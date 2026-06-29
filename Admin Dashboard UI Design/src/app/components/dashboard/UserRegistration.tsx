import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Upload } from 'lucide-react';
import { toast } from 'sonner';

export function UserRegistration() {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    vehicleType: '4wheeler', // डीफॉल्ट व्हॅल्यू सेट केली
    recordType: 'In',
    vehicleNumber: '',
    photo: null as File | null,
  });

  // 🎯 थेट बॅकएंड डेटाबेसच्या Users टेबलमध्ये सेव्ह करण्याचे लॉजिक
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // नामकरणावरून ऑटोमॅटिक ईमेल आयडी तयार करणे
    const cleanName = formData.name.toLowerCase().replace(/\s+/g, '');
    const userEmail = `${cleanName || 'user'}@gmail.com`;

    // गाडीच्या प्रकारानुसार रोल सेट करणे
    const userRole = formData.vehicleType === '2wheeler' ? 'Operator' : 'Security';

    // बॅकएंडच्या UserInput मॉडेलशी मॅच होणारा डेटा
    const userData = {
      name: formData.name,
      email: userEmail,
      role: userRole
    };

    try {
      const response = await fetch('http://localhost:8000/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        toast.success('User registered successfully in Users Page!');
        
        // फॉर्म रिसेट करणे
        setFormData({
          name: '',
          mobile: '',
          vehicleType: '4wheeler',
          recordType: 'In',
          vehicleNumber: '',
          photo: null,
        });

        // ⏱️ १ सेकंदाने पेज रीलोड करणे जेणेकरून डावीकडील Users लिस्ट अपडेट होईल
        setTimeout(() => {
          window.location.reload();
        }, 1000);

      } else {
        toast.error('Failed to register user to database.');
      }
    } catch (error) {
      console.error("Error connecting to backend API:", error);
      toast.error('Backend server error!');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>User Registration</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              placeholder="Enter name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="mobile">Mobile Number</Label>
            <Input
              id="mobile"
              type="tel"
              placeholder="Enter mobile number"
              value={formData.mobile}
              onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              required
            />
          </div>

          {/* Vehicle Type Selection using Buttons (Tabs) */}
          <div className="space-y-2">
            <Label>Vehicle Type</Label>
            <div className="flex gap-2">
              <Button
                type="button"
                variant={formData.vehicleType === '2wheeler' ? 'default' : 'outline'}
                className={`flex-1 ${formData.vehicleType === '2wheeler' ? 'bg-cyan-600 text-white' : ''}`}
                onClick={() => setFormData({ ...formData, vehicleType: '2wheeler' })}
              >
                2 Wheeler
              </Button>
              <Button
                type="button"
                variant={formData.vehicleType === '4wheeler' ? 'default' : 'outline'}
                className={`flex-1 ${formData.vehicleType === '4wheeler' ? 'bg-cyan-600 text-white' : ''}`}
                onClick={() => setFormData({ ...formData, vehicleType: '4wheeler' })}
              >
                4 Wheeler
              </Button>
            </div>
          </div>

          {/* Entry/Exit (In/Out) Selection */}
          <div className="space-y-2">
            <Label>Record Type (In/Out)</Label>
            <div className="flex gap-2">
              <Button
                type="button"
                variant={formData.recordType === 'In' ? 'default' : 'outline'}
                className={`flex-1 ${formData.recordType === 'In' ? 'bg-green-600 hover:bg-green-700 text-white' : ''}`}
                onClick={() => setFormData({ ...formData, recordType: 'In' })}
              >
                In
              </Button>
            </div>
          </div>

          <div>
            <Label htmlFor="vehicleNumber">Vehicle Number Plate</Label>
            <Input
              id="vehicleNumber"
              placeholder="e.g., MH 12 AB 1234"
              value={formData.vehicleNumber}
              onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="photo">Upload Photo</Label>
            <div className="mt-2 flex items-center gap-3">
              <label
                htmlFor="photo"
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <Upload className="w-4 h-4" />
                <span className="text-sm">Choose File</span>
              </label>
              <input
                id="photo"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setFormData({ ...formData, photo: e.target.files?.[0] || null })}
              />
              {formData.photo && (
                <span className="text-sm text-gray-600">{formData.photo.name}</span>
              )}
            </div>
          </div>

          <Button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">
            Register User
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}