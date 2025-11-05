import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar, Clock, User } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface Appointment {
  id: string;
  patientName?: string;
  date: string;
  time: string;
  status: string;
  specialty?: string;
}

interface DoctorAppointmentsProps {
  appointments: Appointment[];
}

export default function DoctorAppointments({ appointments }: DoctorAppointmentsProps) {
  const upcomingAppointments = appointments.filter(apt => apt.status === 'confirmed');
  const completedAppointments = appointments.filter(apt => apt.status === 'completed');
  const cancelledAppointments = appointments.filter(apt => apt.status === 'cancelled');

  const renderAppointments = (appointmentList: Appointment[]) => {
    if (appointmentList.length === 0) {
      return (
        <div className="text-center py-12 text-muted-foreground">
          <Calendar className="size-12 mx-auto mb-4 opacity-50" />
          <p>No appointments</p>
        </div>
      );
    }

    return (
      <div className="space-y-3">
        {appointmentList.map(appointment => (
          <div key={appointment.id} className="p-4 border rounded-lg">
            <div className="flex justify-between items-start mb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <User className="size-4" />
                  <h4>{appointment.patientName || 'Patient'}</h4>
                </div>
                {appointment.specialty && (
                  <p className="text-muted-foreground">{appointment.specialty}</p>
                )}
              </div>
              <Badge variant={
                appointment.status === 'confirmed' ? 'default' :
                appointment.status === 'completed' ? 'secondary' :
                'destructive'
              }>
                {appointment.status}
              </Badge>
            </div>
            <div className="flex gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="size-4" />
                <span>{appointment.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="size-4" />
                <span>{appointment.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Appointments</CardTitle>
        <CardDescription>View and manage patient appointments</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="upcoming">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="upcoming">
              Upcoming ({upcomingAppointments.length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed ({completedAppointments.length})
            </TabsTrigger>
            <TabsTrigger value="cancelled">
              Cancelled ({cancelledAppointments.length})
            </TabsTrigger>
          </TabsList>
          <TabsContent value="upcoming" className="mt-4">
            {renderAppointments(upcomingAppointments)}
          </TabsContent>
          <TabsContent value="completed" className="mt-4">
            {renderAppointments(completedAppointments)}
          </TabsContent>
          <TabsContent value="cancelled" className="mt-4">
            {renderAppointments(cancelledAppointments)}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
