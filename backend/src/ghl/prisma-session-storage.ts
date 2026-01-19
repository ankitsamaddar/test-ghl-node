import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { SessionStorage } from '@gohighlevel/api-client/dist/lib/storage/session-storage';
import { ISessionData } from '@gohighlevel/api-client/dist/lib/storage/interfaces';
import { Logger } from '@gohighlevel/api-client/dist/lib/logging';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PrismaSessionStorage extends SessionStorage implements OnModuleInit, OnModuleDestroy {
  private clientId: string;

  constructor(private prisma: PrismaService) {
    super(undefined); // Pass undefined or minimal config if Logger constructor is strict
  }

  async onModuleInit() {
    await this.init();
  }

  async onModuleDestroy() {
    await this.disconnect();
  }

  setClientId(clientId: string): void {
    this.clientId = clientId;
  }

  async init(): Promise<void> {
    await this.createCollection('ghl_sessions');
  }

  async disconnect(): Promise<void> {
    // Nothing to do for SQLite/Prisma
  }

  async createCollection(collectionName: string): Promise<void> {
    // Prisma handles schema
  }

  async getCollection(collectionName: string): Promise<any> {
    return this.prisma.ghlSession;
  }

  async setSession(resourceId: string, sessionData: ISessionData): Promise<void> {
    await this.prisma.ghlSession.upsert({
      where: { locationId: resourceId },
      create: {
        locationId: resourceId,
        accessToken: sessionData.access_token || '',
        refreshToken: sessionData.refresh_token || '',
        userType: sessionData.userType,
        companyId: sessionData.companyId,
        scope: sessionData.scope,
      },
      update: {
        accessToken: sessionData.access_token || '',
        refreshToken: sessionData.refresh_token || '',
        userType: sessionData.userType,
        companyId: sessionData.companyId,
        scope: sessionData.scope,
      },
    });
  }

  async getSession(resourceId: string): Promise<ISessionData | null> {
    const session = await this.prisma.ghlSession.findUnique({
      where: { locationId: resourceId },
    });

    if (!session) return null;

    return {
      access_token: session.accessToken,
      refresh_token: session.refreshToken,
      locationId: session.locationId,
      userType: session.userType || undefined,
      companyId: session.companyId || undefined,
      scope: session.scope || undefined,
    };
  }

  async deleteSession(resourceId: string): Promise<void> {
    try {
      await this.prisma.ghlSession.delete({
        where: { locationId: resourceId },
      });
    } catch (error) {
      // If the record doesn't exist, we can ignore the error
      if (error && typeof error === 'object' && (error as any).code === 'P2025') {
        // Record to delete does not exist - this is fine
        return;
      }
      // Re-throw any other errors
      throw error;
    }
  }

  async getAccessToken(resourceId: string): Promise<string | null> {
    const session = await this.getSession(resourceId);
    return session?.access_token || null;
  }

  async getRefreshToken(resourceId: string): Promise<string | null> {
    const session = await this.getSession(resourceId);
    return session?.refresh_token || null;
  }
}
