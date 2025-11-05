import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';
import { mockDoctors } from './mockData';
import { Search, Calendar, Clock } from 'lucide-react';
import { Badge } from './ui/badge';

interface AppointmentBookingProps {
  patientId: string;
  onBook: (appointment: any) => void;
}

export default function AppointmentBooking({ patientId, onBook }: AppointmentBookingProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const specialties = Array.from(new Set(mockDoctors.map(d => d.specialty)));

  const filteredDoctors = mockDoctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'all' || doctor.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const handleBookAppointment = () => {
    if (!selectedDoctor || !selectedDate || !selectedTime) {
      toast.error('Please select doctor, date and time');
      return;
    }

    const appointment = {
      patientId,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      date: selectedDate,
      time: selectedTime,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    onBook(appointment);
    toast.success('Appointment booked successfully!');
    
    // Reset form
    setSelectedDoctor(null);
    setSelectedDate('');
    setSelectedTime('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Doctor Search */}
      <Card>
        <CardHeader>
          <CardTitle>Search for Doctors</CardTitle>
          <CardDescription>Find doctors by name, specialty, or availability</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Search</Label>
            <div className="relative">
              <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Filter by Specialty</Label>
            <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Specialties</SelectItem>
                {specialties.map(specialty => (
                  <SelectItem key={specialty} value={specialty}>{specialty}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {filteredDoctors.map(doctor => (
              <div
                key={doctor.id}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedDoctor?.id === doctor.id ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                }`}
                onClick={() => setSelectedDoctor(doctor)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4>{doctor.name}</h4>
                    <p className="text-muted-foreground">{doctor.specialty}</p>
                    <p className="text-muted-foreground">{doctor.experience} years experience</p>
                  </div>
                  <Badge variant={doctor.available ? 'default' : 'secondary'}>
                    {doctor.available ? 'Available' : 'Busy'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Booking Form */}
      <Card>
        <CardHeader>
          <CardTitle>Book Appointment</CardTitle>
          <CardDescription>Select date and time slot</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {selectedDoctor ? (
            <>
              <div className="p-4 bg-muted rounded-lg">
                <h4>Selected Doctor</h4>
                <p className="text-muted-foreground">{selectedDoctor.name}</p>
                <p className="text-muted-foreground">{selectedDoctor.specialty}</p>
              </div>

              <div className="space-y-2">
                <Label>Available Days</Label>
                <div className="flex flex-wrap gap-2">
                  {selectedDoctor.availableDays.map((day: string) => (
                    <Badge key={day} variant="outline">{day}</Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">
                  <Calendar className="inline size-4 mr-2" />
                  Select Date
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time">
                  <Clock className="inline size-4 mr-2" />
                  Select Time Slot
                </Label>
                <Select value={selectedTime} onValueChange={setSelectedTime}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedDoctor.timeSlots.map((slot: string) => (
                      <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={handleBookAppointment} className="w-full">
                Confirm Booking
              </Button>
            </>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Search className="size-12 mx-auto mb-4 opacity-50" />
              <p>Please select a doctor from the list</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
