'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { createContact, getContacts } from '@/lib/auth';
import { faker } from '@faker-js/faker';
import { toast } from 'sonner';

interface Contact {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export default function LeadForm() {
  const [loading, setLoading] = useState(false);
  const [contactsLoading, setContactsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    gender: '',
    address1: '',
    city: '',
    state: '',
    postalCode: '',
  });
  const [recentContacts, setRecentContacts] = useState<Contact[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenderChange = (value: string) => {
    setFormData({ ...formData, gender: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createContact(formData);
      toast.success('Lead created successfully!');
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        gender: '',
        address1: '',
        city: '',
        state: '',
        postalCode: '',
      });

      // Refresh contacts to show the newly created contact
      await loadRecentContacts();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message :  'Failed to create lead'
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const loadRecentContacts = async () => {
    setContactsLoading(true);
    try {
      const response = await getContacts();
      // Get the most recent 5 contacts
      const contacts = response.contacts?.slice(0, 5) || [];
      setRecentContacts(contacts);
    } catch (error) {
      console.error('Failed to load contacts:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      toast.error('Failed to load contacts: ' + errorMessage);
    } finally {
      setContactsLoading(false);
    }
  };

  useEffect(() => {
    // Load recent contacts when component mounts
    loadRecentContacts();
  }, []);

  const generateDummyLead = () => {
    const gender = faker.person.sexType();
    const firstName = faker.person.firstName(gender);
    const lastName = faker.person.lastName(gender);

    setFormData({
      firstName,
      lastName,
      email: faker.internet.email({ firstName, lastName }),
      phone: faker.phone.number(),
      gender,
      address1: faker.location.streetAddress(),
      city: faker.location.city(),
      state: faker.location.state(),
      postalCode: faker.location.zipCode(),
    });
    toast.info('Form filled with dummy data');
  };

  return (
    <div className="flex p-3 gap-x-4 space-y-0">
      <Card className="w-full max-w-2xl mx-auto flex flex-col min-h-150">
        <CardHeader>
          <CardTitle>Create New Lead</CardTitle>
          <CardDescription>Enter contact details to create a new lead in GHL.</CardDescription>
        </CardHeader>
        <CardContent className="grow">
          <div className="flex justify-end mb-4">
            <Button type="button" variant="outline" onClick={generateDummyLead}>
              Generate Dummy Lead
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <Select value={formData.gender} onValueChange={handleGenderChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address1">Address</Label>
              <Input id="address1" name="address1" value={formData.address1} onChange={handleChange} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" name="city" value={formData.city} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="state">State</Label>
                <Input id="state" name="state" value={formData.state} onChange={handleChange} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="postalCode">Postal Code</Label>
              <Input id="postalCode" name="postalCode" value={formData.postalCode} onChange={handleChange} />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Creating...' : 'Create Lead'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Recent Contacts Section */}
      <Card className="w-full max-w-2xl mx-auto flex flex-col min-h-150">
        <CardHeader>
          <CardTitle>Recent Contacts</CardTitle>
          <CardDescription>Your most recently created contacts in GHL.</CardDescription>
        </CardHeader>
        <CardContent className="grow">
          {contactsLoading ? (
            <div className="text-center py-4 grow flex items-center justify-center">Loading contacts...</div>
          ) : recentContacts.length > 0 ? (
            <div className="space-y-4 grow">
              {recentContacts.map((contact, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="font-medium">{contact.firstName} {contact.lastName}</div>
                  <div className="text-sm text-gray-600">{contact.email}</div>
                  <div className="text-sm text-gray-600">{contact.phone}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 text-gray-500 grow flex items-center justify-center">No contacts found. Create your first lead!</div>
          )}

          <div className="mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={loadRecentContacts}
              disabled={contactsLoading}
            >
              {contactsLoading ? 'Refreshing...' : 'Refresh Contacts'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
