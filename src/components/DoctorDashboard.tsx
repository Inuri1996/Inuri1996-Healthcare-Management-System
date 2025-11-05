import { useState } from 'react';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { User } from '../App';
import { LogOut, UserCircle, Calendar, FileText, ClipboardList } from 'lucide-react';
import DoctorProfile from './DoctorProfile';
import DoctorAppointments from './DoctorAppointments';
import PatientHistory from './PatientHistory';
import PrescriptionManagement from './PrescriptionManagement';
import { mockAppointments, mockPatients, mockPrescriptions } from './mockData';

interface DoctorDashboardProps {
  user: User;
  onLogout: () => void;
}

export default function DoctorDashboard({ user, onLogout }: DoctorDashboardProps) {
  const [appointments] = useState(mockAppointments);
  const [patients] = useState(mockPatients);
  const [prescriptions, setPrescriptions] = useState(mockPrescriptions);

  const handleUpdatePrescription = (updatedPrescription: any) => {
    setPrescriptions(prescriptions.map(rx =>
      rx.id === updatedPrescription.id ? updatedPrescription : rx
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1>Doctor Portal</h1>
              <p className="text-muted-foreground">Welcome, Dr. {user.name}</p>
            </div>
            <Button variant="outline" onClick={onLogout}>
              <LogOut className="size-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList>
            <TabsTrigger value="profile">
              <UserCircle className="size-4 mr-2" />
              My Profile
            </TabsTrigger>
            <TabsTrigger value="appointments">
              <Calendar className="size-4 mr-2" />
              Appointments
            </TabsTrigger>
            <TabsTrigger value="patients">
              <ClipboardList className="size-4 mr-2" />
              Patient History
            </TabsTrigger>
            <TabsTrigger value="prescriptions">
              <FileText className="size-4 mr-2" />
              Prescriptions
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <DoctorProfile userId={user.id} />
          </TabsContent>

          <TabsContent value="appointments">
            <DoctorAppointments appointments={appointments} />
          </TabsContent>

          <TabsContent value="patients">
            <PatientHistory patients={patients} />
          </TabsContent>

          <TabsContent value="prescriptions">
            <PrescriptionManagement
              prescriptions={prescriptions}
              onUpdate={handleUpdatePrescription}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
