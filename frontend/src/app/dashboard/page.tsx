'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getGhlStatus, disconnectGhl, logout, getUserProfile } from '@/lib/auth';
import LeadForm from '@/components/lead-form';
import { toast } from 'sonner';

export default function Dashboard() {
  const router = useRouter();
  const [ghlStatus, setGhlStatus] = useState<{ connected: boolean; locationId: string | null }>({ connected: false, locationId: null });
  const [user, setUser] = useState<{ name: string | null; email: string } | null>(null);
  const [loading, setLoading] = useState(true);

  const checkStatus = async () => {
    try {
      const status = await getGhlStatus();
      setGhlStatus(status);
      return status;
    } catch (error) {
      console.error('Failed to check GHL status', error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const loadUserProfile = async () => {
    try {
      const profile = await getUserProfile();
      setUser({
        name: profile.name,
        email: profile.email
      });
    } catch (error) {
      console.error('Failed to load user profile', error);
      // User might not be authenticated, redirect to login
      // Only redirect if we get a 401/403 error, not for other types of errors
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as { response?: { status: number } };
        if (axiosError.response?.status === 401 || axiosError.response?.status === 403) {
          window.location.href = '/login'
        }
      }
    }
  };

  useEffect(() => {
    const init = async () => {
      // Load user profile first
      await loadUserProfile();

      const status = await checkStatus();

      const params = new URLSearchParams(window.location.search);
      if (params.get('success') === 'true') {
        toast.success('Successfully connected to GHL!');
        const freshStatus = await checkStatus();
        if (freshStatus) {
            setGhlStatus({ connected: true, locationId: freshStatus.locationId });
        }
        window.history.replaceState({}, '', '/dashboard');
      } else if (params.get('error')) {
        toast.error('Failed to connect to GHL: ' + params.get('error'));
      }
    };

    init();
  }, []);

  const handleConnectGhl = () => {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';
    window.location.href = `${backendUrl}/oauth/install`;
  };

  const handleDisconnectGhl = async () => {
    try {
      await disconnectGhl();
      toast.success('Disconnected from GHL');
      setGhlStatus({ connected: false, locationId: null });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to disconnect DHL'
      toast.error(errorMessage);
    }
  };

  const handleLogout = () => {
    logout();
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-8 px-6">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          {user && (
            <p className="text-gray-600 mt-1">
              Welcome, {user.name || user.email.split('@')[0]}!
            </p>
          )}
        </div>
        <Button variant="outline" onClick={handleLogout}>Logout</Button>
      </div>

      <div className="grid gap-8 px-6">
        <Card>
          <CardHeader>
            <CardTitle>GoHighLevel Integration</CardTitle>
          </CardHeader>
          <CardContent>
            {ghlStatus.connected ? (
              <div className="flex justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">Connected</div>
                  <span className="text-gray-600">Location ID: {ghlStatus.locationId}</span>
                </div>
                <Button variant="destructive" onClick={handleDisconnectGhl} className="w-max self-start -mt-6.5">
                  Disconnect
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <p className="text-gray-600">Connect your GoHighLevel account to start creating leads.</p>
                <Button onClick={handleConnectGhl}>Connect GHL</Button>
              </div>
            )}
          </CardContent>
        </Card>

        {ghlStatus.connected && (
          <LeadForm />
        )}
      </div>
    </div>
  );
}
