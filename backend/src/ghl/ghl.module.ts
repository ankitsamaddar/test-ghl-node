import { Module } from '@nestjs/common';
import { GhlController } from './ghl.controller';
import { GhlService } from './ghl.service';
import { PrismaSessionStorage } from './prisma-session-storage';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    ConfigModule,
  ],
  controllers: [GhlController],
  providers: [GhlService, PrismaSessionStorage],
  exports: [GhlService],
})
export class GhlModule {}
