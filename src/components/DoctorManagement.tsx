import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { toast } from 'sonner@2.0.3';
import { Plus, Edit, UserPlus, Clock } from 'lucide-react';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  email: string;
  phone: string;
  available: boolean;
  availableDays: string[];
  timeSlots: string[];
}

interface DoctorManagementProps {
  doctors: Doctor[];
  onUpdate: (doctor: Doctor) => void;
  onCreate: (doctor: Omit<Doctor, 'id'>) => void;
}

export default function DoctorManagement({ doctors, onUpdate, onCreate }: DoctorManagementProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const allDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const commonTimeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'];

  const emptyDoctor = {
    name: '',
    specialty: '',
    experience: '',
    email: '',
    phone: '',
    available: true,
    availableDays: [],
    timeSlots: [],
  };

  const [formData, setFormData] = useState(emptyDoctor);

  const handleCreate = () => {
    setIsCreating(true);
    setFormData(emptyDoctor);
    setEditingDoctor(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (doctor: Doctor) => {
    setIsCreating(false);
    setEditingDoctor(doctor);
    setFormData(doctor);
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.specialty || !formData.email) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (isCreating) {
      onCreate(formData);
      toast.success('Doctor profile created successfully');
    } else if (editingDoctor) {
      onUpdate({ ...formData, id: editingDoctor.id });
      toast.success('Doctor profile updated successfully');
    }

    setIsDialogOpen(false);
    setFormData(emptyDoctor);
  };

  const toggleDay = (day: string) => {
    setFormData({
      ...formData,
      availableDays: formData.availableDays.includes(day)
        ? formData.availableDays.filter(d => d !== day)
        : [...formData.availableDays, day]
    });
  };

  const toggleTimeSlot = (slot: string) => {
    setFormData({
      ...formData,
      timeSlots: formData.timeSlots.includes(slot)
        ? formData.timeSlots.filter(s => s !== slot)
        : [...formData.timeSlots, slot]
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>Doctor Management</CardTitle>
            <CardDescription>Create and edit doctor profiles</CardDescription>
          </div>
          <Button onClick={handleCreate}>
            <Plus className="size-4 mr-2" />
            Add Doctor
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {doctors.map(doctor => (
            <div key={doctor.id} className="p-4 border rounded-lg">
              <div className="flex justify-between items-start">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <h4>{doctor.name}</h4>
                    <Badge variant={doctor.available ? 'default' : 'secondary'}>
                      {doctor.available ? 'Available' : 'Unavailable'}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-muted-foreground">
                    <div>
                      <span>Specialty:</span> {doctor.specialty}
                    </div>
                    <div>
                      <span>Experience:</span> {doctor.experience} years
                    </div>
                    <div>
                      <span>Email:</span> {doctor.email}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {doctor.availableDays.slice(0, 3).map(day => (
                      <Badge key={day} variant="outline">{day}</Badge>
                    ))}
                    {doctor.availableDays.length > 3 && (
                      <Badge variant="outline">+{doctor.availableDays.length - 3} more</Badge>
                    )}
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleEdit(doctor)}>
                  <Edit className="size-4 mr-2" />
                  Edit
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Create/Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {isCreating ? 'Create Doctor Profile' : 'Edit Doctor Profile'}
              </DialogTitle>
              <DialogDescription>
                {isCreating ? 'Add a new doctor to the system' : 'Update doctor information'}
              </DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="basic">
                  <UserPlus className="size-4 mr-2" />
                  Basic Info
                </TabsTrigger>
                <TabsTrigger value="availability">
                  <Clock className="size-4 mr-2" />
                  Availability
                </TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Dr. John Smith"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="specialty">Specialty *</Label>
                    <Input
                      id="specialty"
                      value={formData.specialty}
                      onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                      placeholder="Cardiology"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Input
                      id="experience"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      placeholder="15"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="doctor@hospital.com"
                    />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 234-567-8900"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="availability" className="space-y-4 mt-4">
                <div className="space-y-3">
                  <Label>Available Days</Label>
                  <div className="flex flex-wrap gap-2">
                    {allDays.map(day => (
                      <Badge
                        key={day}
                        variant={formData.availableDays.includes(day) ? 'default' : 'outline'}
                        className="cursor-pointer"
                        onClick={() => toggleDay(day)}
                      >
                        {day}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Time Slots</Label>
                  <div className="flex flex-wrap gap-2">
                    {commonTimeSlots.map(slot => (
                      <Badge
                        key={slot}
                        variant={formData.timeSlots.includes(slot) ? 'default' : 'outline'}
                        className="cursor-pointer"
                        onClick={() => toggleTimeSlot(slot)}
                      >
                        {slot}
                      </Badge>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSave}>
                {isCreating ? 'Create' : 'Save Changes'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
