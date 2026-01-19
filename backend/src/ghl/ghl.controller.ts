import { Controller, Get, Delete, Query, Res, Req, UseGuards, HttpCode, HttpStatus, Logger } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Response } from 'express';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { GhlService } from './ghl.service';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('oauth')
@Controller('oauth')
export class GhlController {
  private readonly logger = new Logger(GhlController.name);

  constructor(
    private ghlService: GhlService,
    private prisma: PrismaService,
    private configService: ConfigService,
  ) {}

  @Get('install')
  @ApiOperation({ summary: 'Redirect to GHL Authorization URL' })
  async install(@Res() res: Response) {
    this.logger.log('Initiating GHL OAuth installation flow');

    const clientId = this.configService.get<string>('GHL_CLIENT_ID');
    const redirectUri = this.configService.get<string>('GHL_REDIRECT_URI');
    const versionId = this.configService.get<string>('GHL_VERSION_ID');
    const scopes = 'contacts.readonly contacts.write';

    if (!clientId || !redirectUri) {
      this.logger.error('GHL credentials not configured');
      return res.status(500).json({ error: 'GHL credentials not configured' });
    }

    this.logger.log('Redirecting to GHL authorization URL', {
      clientId,
      redirectUri,
      scopes,
      versionId
    });

    // Construct URL manually for specific GHL Marketplace flow
    const url = new URL('https://marketplace.gohighlevel.com/oauth/chooselocation');
    url.searchParams.set('response_type', 'code');
    url.searchParams.set('redirect_uri', redirectUri);
    url.searchParams.set('client_id', clientId);
    url.searchParams.set('scope', scopes);

    if (versionId) {
      url.searchParams.set('version_id', versionId);
    }

    return res.redirect(url.toString());
  }

  @Get('callback')
  @ApiOperation({ summary: 'Handle GHL OAuth Callback' })
  async callback(@Query('code') code: string, @Query('locationId') locationId: string, @Res() res: Response) {
    this.logger.log('Processing GHL OAuth callback', { code: !!code, locationId });

    try {
      if (!code) {
        this.logger.warn('OAuth callback received without authorization code');
        const frontendUrl = this.configService.get<string>('FRONTEND_URL') || 'http://localhost:3000';
        return res.redirect(`${frontendUrl}/dashboard?error=no_code`);
      }

      const clientId = this.configService.get<string>('GHL_CLIENT_ID');
      const clientSecret = this.configService.get<string>('GHL_CLIENT_SECRET');

      if (!clientId || !clientSecret) {
        this.logger.error('GHL credentials not configured for token exchange');
        const frontendUrl = this.configService.get<string>('FRONTEND_URL') || 'http://localhost:3000';
        return res.redirect(`${frontendUrl}/dashboard?error=server_error`);
      }

      this.logger.log('Exchanging authorization code for access token');

      const token = await this.ghlService.client.oauth.getAccessToken({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        grant_type: 'authorization_code',
      });

      this.logger.log('Successfully obtained access token', {
        locationId: token.locationId,
        expiresIn: token.expires_in
      });

      if (token.locationId) {
        await this.ghlService.client.getSessionStorage().setSession(token.locationId, token);
        this.logger.log('Stored GHL session for location', { locationId: token.locationId });
      }

      const frontendUrl = this.configService.get<string>('FRONTEND_URL') || 'http://localhost:3000';
      return res.redirect(`${frontendUrl}/dashboard?success=true`);
    } catch (error) {
      this.logger.error('Error processing GHL OAuth callback:', error);
      const frontendUrl = this.configService.get<string>('FRONTEND_URL') || 'http://localhost:3000';
      return res.redirect(`${frontendUrl}/dashboard?error=auth_failed`);
    }
  }

  @Get('status')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Check GHL Connection Status' })
  async status(@Req() req: any) {
    this.logger.log('Checking GHL connection status for user', { userId: req.user?.userId });

    const sessions = await this.prisma.ghlSession.findMany({ take: 1 });
    const connected = sessions.length > 0;

    this.logger.log('GHL connection status checked', { connected, sessionCount: sessions.length });

    return {
      connected,
      locationId: connected ? sessions[0].locationId : null
    };
  }

  @Delete('disconnect')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Disconnect GHL' })
  async disconnect(@Req() req: any) {
    this.logger.log('Processing GHL disconnect request for user', { userId: req.user?.userId });

    const sessions = await this.prisma.ghlSession.findMany({ take: 1 });

    if (sessions.length > 0) {
      const locationId = sessions[0].locationId;

      try {
        // Remove session from GHL client's session storage
        // This will also delete the session from the database via PrismaSessionStorage.deleteSession
        await this.ghlService.client.getSessionStorage().deleteSession(locationId);

        this.logger.log('Disconnected GHL integration', { locationId });
      } catch (error) {
        this.logger.error('Error disconnecting GHL integration:', error);
        // Still return success since the important thing is that we tried to clean up
      }
    } else {
      this.logger.warn('Attempted to disconnect GHL, but no active session found');
    }

    return;
  }
}
