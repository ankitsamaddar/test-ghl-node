import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { GhlService } from '../ghl/ghl.service';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ContactsService {
  private readonly logger = new Logger(ContactsService.name);

  constructor(
    private ghlService: GhlService,
    private prisma: PrismaService,
  ) {}

  async createContact(data: any) {
    this.logger.log('Creating contact in GHL', { data });

    const session = await this.prisma.ghlSession.findFirst();

    if (!session) {
      this.logger.warn('GHL not connected when attempting to create contact');
      throw new BadRequestException('GHL not connected. Please connect first.');
    }

    try {
      this.logger.log('Sending contact creation request to GHL API', {
        locationId: session.locationId,
        contactData: {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          gender: data.gender,
          address1: data.address1,
          city: data.city,
          state: data.state,
          postalCode: data.postalCode,
          source: 'Custom App API',
        }
      });

      const response = await this.ghlService.client.contacts.createContact({
        firstName: data.firstName,
        lastName: data.lastName,
        name: data.name || `${data.firstName} ${data.lastName}`,
        email: data.email,
        phone: data.phone,
        locationId: session.locationId,
        gender: data.gender,
        address1: data.address1,
        city: data.city,
        state: data.state,
        postalCode: data.postalCode,
        website: data.website,
        timezone: data.timezone,
        dnd: data.dnd,
        tags: data.tags,
        customFields: data.customFields,
        source: data.source || 'Custom App API',
        country: data.country,
        companyName: data.companyName,
        assignedTo: data.assignedTo,
        // Only include dateOfBirth if it exists
        ...(data.dateOfBirth && { dateOfBirth: data.dateOfBirth }),
      });

      this.logger.log('Successfully created contact in GHL', {
        contactId: response.contact?.id || 'unknown'
      });

      return response;
    } catch (error) {
      this.logger.error('Error creating contact in GHL:', error?.response?.data || error?.message || error);
      throw new BadRequestException('Failed to create contact in GHL: ' + (error?.response?.data?.message || error?.message || 'Unknown error'));
    }
  }

  async getContacts(locationId?: string) {
    this.logger.log('Fetching contacts from GHL', { locationId });

    const session = await this.prisma.ghlSession.findFirst();

    if (!session) {
      this.logger.warn('GHL not connected when attempting to fetch contacts');
      throw new BadRequestException('GHL not connected. Please connect first.');
    }

    const actualLocationId = locationId || session.locationId;

    try {
      this.logger.log('Sending contacts retrieval request to GHL API', {
        locationId: actualLocationId
      });

      const response = await this.ghlService.client.contacts.getContacts({
        locationId: actualLocationId,
        limit: 50, // Default limit
      });

      this.logger.log('Successfully retrieved contacts from GHL', { count: response.contacts?.length || 0 });

      return response;
    } catch (error) {
      this.logger.error('Error fetching contacts from GHL:', error?.response?.data || error?.message || error);
      throw new BadRequestException('Failed to fetch contacts from GHL: ' + (error?.response?.data?.message || error?.message || 'Unknown error'));
    }
  }
}
