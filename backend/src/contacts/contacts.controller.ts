import { Controller, Post, Body, UseGuards, Req, Get, Query } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('contacts')
@Controller('contacts')
export class ContactsController {
  constructor(private contactsService: ContactsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new contact in GHL' })
  async create(@Body() body: any, @Req() req: any) {
    return this.contactsService.createContact(body);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all contacts from GHL' })
  async findAll(@Query('locationId') locationId?: string) {
    return this.contactsService.getContacts(locationId);
  }
}
