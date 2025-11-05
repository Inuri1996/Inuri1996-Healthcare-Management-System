import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';
import { Badge } from './ui/badge';
import { X } from 'lucide-react';

interface DoctorProfileProps {
  userId: string;
}

export default function DoctorProfile({ userId }: DoctorProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Dr. John Smith',
    email: 'john.smith@hospital.com',
    specialty: 'Cardiology',
    experience: '15',
    qualification: 'MD, FACC',
    phone: '+1 234-567-8900',
    bio: 'Board-certified cardiologist with 15 years of experience in treating cardiovascular diseases.',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Friday'],
    timeSlots: ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'],
  });

  const allDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const handleSave = () => {
    toast.success('Profile updated successfully');
    setIsEditing(false);
  };

  const toggleDay = (day: string) => {
    setProfile({
      ...profile,
      availableDays: profile.availableDays.includes(day)
        ? profile.availableDays.filter(d => d !== day)
        : [...profile.availableDays, day]
    });
  };

  const addTimeSlot = (time: string) => {
    if (time && !profile.timeSlots.includes(time)) {
      setProfile({
        ...profile,
        timeSlots: [...profile.timeSlots, time].sort()
      });
    }
  };

  const removeTimeSlot = (time: string) => {
    setProfile({
      ...profile,
      timeSlots: profile.timeSlots.filter(t => t !== time)
    });
  };

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>Doctor Profile</CardTitle>
              <CardDescription>Manage your professional information</CardDescription>
            </div>
            {!isEditing ? (
              <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
            ) : (
              <div className="space-x-2">
                <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
                <Button onClick={handleSave}>Save Changes</Button>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                disabled={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                disabled={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialty">Specialty</Label>
              <Input
                id="specialty"
                value={profile.specialty}
                onChange={(e) => setProfile({ ...profile, specialty: e.target.value })}
                disabled={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="experience">Years of Experience</Label>
              <Input
                id="experience"
                value={profile.experience}
                onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                disabled={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="qualification">Qualifications</Label>
              <Input
                id="qualification"
                value={profile.qualification}
                onChange={(e) => setProfile({ ...profile, qualification: e.target.value })}
                disabled={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                disabled={!isEditing}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Biography</Label>
            <Textarea
              id="bio"
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              disabled={!isEditing}
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Availability Settings</CardTitle>
          <CardDescription>Set your available days and time slots</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Available Days</Label>
            <div className="flex flex-wrap gap-2">
              {allDays.map(day => (
                <Badge
                  key={day}
                  variant={profile.availableDays.includes(day) ? 'default' : 'outline'}
                  className={isEditing ? 'cursor-pointer' : ''}
                  onClick={() => isEditing && toggleDay(day)}
                >
                  {day}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Label>Time Slots</Label>
            <div className="flex flex-wrap gap-2 mb-3">
              {profile.timeSlots.map(time => (
                <Badge key={time} variant="secondary" className="gap-1">
                  {time}
                  {isEditing && (
                    <X
                      className="size-3 cursor-pointer"
                      onClick={() => removeTimeSlot(time)}
                    />
                  )}
                </Badge>
              ))}
            </div>
            {isEditing && (
              <div className="flex gap-2">
                <Input
                  type="time"
                  id="newTimeSlot"
                  placeholder="Add time slot"
                />
                <Button
                  onClick={() => {
                    const input = document.getElementById('newTimeSlot') as HTMLInputElement;
                    if (input.value) {
                      const time = new Date(`2000-01-01 ${input.value}`).toLocaleTimeString('en-US', {
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true
                      });
                      addTimeSlot(time);
                      input.value = '';
                    }
                  }}
                >
                  Add Slot
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
