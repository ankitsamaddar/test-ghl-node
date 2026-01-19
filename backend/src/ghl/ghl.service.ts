import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HighLevel } from '@gohighlevel/api-client';
import { PrismaSessionStorage } from './prisma-session-storage';

@Injectable()
export class GhlService {
  public client: HighLevel;

  constructor(
    private configService: ConfigService,
    private sessionStorage: PrismaSessionStorage,
  ) {
    const clientId = this.configService.get<string>('GHL_CLIENT_ID');
    const clientSecret = this.configService.get<string>('GHL_CLIENT_SECRET');

    if (!clientId || !clientSecret) {
      console.warn('GHL_CLIENT_ID or GHL_CLIENT_SECRET not set');
    }

    this.client = new HighLevel({
      clientId: clientId || '',
      clientSecret: clientSecret || '',
      sessionStorage: this.sessionStorage as any, // Cast to any to satisfy SDK interface matching
    });
  }
}
