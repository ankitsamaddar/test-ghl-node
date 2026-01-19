import { Controller, Request, Post, UseGuards, Body, UnauthorizedException, Res, Logger, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import type { Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  constructor(
    private authService: AuthService,
    private configService: ConfigService
  ) {}

  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  async login(@Body() loginDto: LoginDto, @Res() res: Response) {
    this.logger.log('Processing login request', { email: loginDto.email });

    const user = await this.authService.validateUser(loginDto.email, loginDto.password);
    if (!user) {
      this.logger.warn('Invalid login attempt', { email: loginDto.email });
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = await this.authService.login(user);
    this.logger.log('User login successful', { userId: user.id, email: user.email });

    // Set HttpOnly cookie
    const cookieOptions = {
      httpOnly: true,
      expires: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
      path: '/',
    };

    res.cookie('token', token.access_token, cookieOptions);

    return res.json({
      access_token: token.access_token,
      user: token.user
    });
  }

  @Post('register')
  @ApiOperation({ summary: 'Register new user' })
  async register(@Body() registerDto: RegisterDto, @Res() res: Response) {
    this.logger.log('Processing registration request', { email: registerDto.email, name: registerDto.name });

    const token = await this.authService.register(registerDto);
    this.logger.log('User registration successful', { userId: token.user.id, email: token.user.email });

    const cookieOptions = {
      httpOnly: true,
      expires: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
      path: '/',
    };

    res.cookie('token', token.access_token, cookieOptions);

    return res.json({
      access_token: token.access_token,
      user: token.user
    });
  }

  @Get('profile')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user profile' })
  async getProfile(@Request() req: any) {
    this.logger.log('Processing profile request', { userId: req.user.userId });

    const userProfile = await this.authService.getUserProfile(req.user.userId);

    return {
      id: userProfile.id,
      email: userProfile.email,
      name: userProfile.name,
      createdAt: userProfile.createdAt
    };
  }
}
