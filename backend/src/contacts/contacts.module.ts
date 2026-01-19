import { Module } from '@nestjs/common';
import { ContactsController } from './contacts.controller';
import { ContactsService } from './contacts.service';
import { GhlModule } from '../ghl/ghl.module';

@Module({
  imports: [GhlModule],
  controllers: [ContactsController],
  providers: [ContactsService]
})
export class ContactsModule {}
