import { useState, useEffect } from 'react';

import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

import {
  Search,
  Car,
  Clock,
  Printer,
} from 'lucide-react';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';

interface Vehicle {
  id: number;
  plate: string;
  owner: string;
  type: string;
  lastEntry: string;
  status: string;
  category: string;
}

export default function Vehicles() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/vehicles');
        if (!response.ok) {
          throw new Error('Failed to fetch vehicles');
        }
        const data = await response.json();
        setVehicles(data);
      } catch (err) {
        console.error('Error fetching vehicles:', err);
        setError('Failed to load vehicle data');
        // Fallback to mock data if API fails
        setVehicles([
          {
            id: 1,
            plate: 'MH 12 AB 1234',
            owner: 'Rajesh Kumar',
            type: '4W',
            lastEntry: '09:15 AM',
            status: 'In',
            category: 'Staff',
          },
          {
            id: 2,
            plate: 'MH 14 CD 5678',
            owner: 'Priya Sharma',
            type: '2W',
            lastEntry: '10:30 AM',
            status: 'Out',
            category: 'Visitor',
          },
          {
            id: 3,
            plate: 'MH 09 EF 9012',
            owner: 'Suresh Patil',
            type: '4W',
            lastEntry: '08:45 AM',
            status: 'In',
            category: 'Student',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, []);

  const handleRowClick = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
  };

  const filteredVehicles = vehicles.filter(
    (v) =>
      v.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.owner.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="p-6 space-y-6 bg-slate-50 min-h-screen">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Vehicles</h1>
          <p className="text-gray-600 mt-1">Loading vehicle data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-slate-50 min-h-screen">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Vehicles
        </h1>

        <p className="text-gray-600 mt-1">
          Monitor vehicle entries and exits
        </p>
        {error && (
          <p className="text-red-600 mt-2 text-sm">
            {error} - Showing cached data
          </p>
        )}
      </div>

      {/* Main Card */}
      <Card className="shadow-sm border-0 rounded-2xl overflow-hidden">

        {/* Search Bar */}
        <div className="px-6 py-5 border-b bg-white flex justify-between items-center flex-wrap gap-4">

          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />

            <Input
              placeholder="Search vehicles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 rounded-xl"
            />
          </div>

          <p className="text-sm text-gray-500 font-medium">
            {filteredVehicles.length} Records
          </p>

        </div>

        {/* Table */}
        <CardContent className="p-0 overflow-auto">

          <table className="w-full text-left">

            {/* Header */}
            <thead className="bg-gray-50 border-b text-gray-600 text-sm font-semibold">
              <tr>
                <th className="px-8 py-4">
                  Plate Number
                </th>

                <th className="px-8 py-4">
                  Owner Name
                </th>

                <th className="px-8 py-4">
                  Vehicle Type
                </th>

                <th className="px-8 py-4 text-right">
                  Status
                </th>
              </tr>
            </thead>

            {/* Body */}
            <tbody className="divide-y">

              {filteredVehicles.map((vehicle) => (
                <tr
                  key={vehicle.id}
                  onClick={() => handleRowClick(vehicle)}
                  className="cursor-pointer hover:bg-cyan-50 transition-all"
                >

                  {/* Plate */}
                  <td className="px-8 py-5 font-medium text-gray-900 text-base">
                    {vehicle.plate}
                  </td>

                  {/* Owner */}
                  <td className="px-8 py-5 text-gray-700 font-medium">
                    {vehicle.owner}
                  </td>

                  {/* Type */}
                  <td className="px-8 py-5 text-gray-700">
                    {vehicle.type}
                  </td>

                  {/* Status */}
                  <td className="px-8 py-5 text-right">
                    <span
                      className={`px-4 py-1 rounded-full text-xs font-medium ${
                        vehicle.status === 'In'
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-300 text-gray-700'
                      }`}
                    >
                      {vehicle.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* POPUP MODAL */}
      <Dialog
        open={!!selectedVehicle}
        onOpenChange={() => setSelectedVehicle(null)}
      >
        <DialogContent className="sm:max-w-lg rounded-3xl p-0 overflow-hidden border-0">

          {/* Header */}
          <DialogHeader className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-6">

            <DialogTitle className="text-2xl font-bold flex items-center gap-3">

              <div className="bg-white/20 p-2 rounded-xl">
                <Car className="w-6 h-6" />
              </div>

              Vehicle Details

            </DialogTitle>

          </DialogHeader>

          {selectedVehicle && (
            <div className="p-6 space-y-6">

              {/* Vehicle Info */}
              <div className="flex flex-col items-center text-center">

                <div className="w-24 h-24 rounded-full bg-cyan-100 flex items-center justify-center mb-4 shadow-lg">
                  <Car className="w-12 h-12 text-cyan-600" />
                </div>

                <h2 className="text-3xl font-bold text-gray-900">
                  {selectedVehicle.plate}
                </h2>

                <p className="text-gray-500 mt-1">
                  {selectedVehicle.owner}
                </p>

              </div>

              {/* Details */}
              <div className="space-y-5 border-t pt-5">

                {/* Category */}
                <div className="flex items-center gap-4">

                  <div className="bg-cyan-100 p-3 rounded-full">
                    <Car className="w-5 h-5 text-cyan-600" />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Vehicle Category
                    </p>

                    <p className="font-medium text-gray-800">
                      {selectedVehicle.category}
                    </p>
                  </div>

                </div>

                {/* Last Entry */}
                <div className="flex items-center gap-4">

                  <div className="bg-cyan-100 p-3 rounded-full">
                    <Clock className="w-5 h-5 text-cyan-600" />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Last Entry Time
                    </p>

                    <p className="font-medium text-gray-800">
                      {selectedVehicle.lastEntry}
                    </p>
                  </div>

                </div>

                {/* Status */}
                <div className="flex items-center gap-4">

                  <div className="bg-cyan-100 p-3 rounded-full">
                    <Car className="w-5 h-5 text-cyan-600" />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Current Status
                    </p>

                    <p
                      className={`font-semibold ${
                        selectedVehicle.status === 'In'
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}
                    >
                      {selectedVehicle.status === 'In'
                        ? 'Inside Campus'
                        : 'Outside Campus'}
                    </p>
                  </div>

                </div>

              </div>

              {/* Button */}
              <div className="pt-2">

                <Button className="w-full bg-cyan-500 hover:bg-cyan-600 rounded-xl h-11 text-white font-medium">
                  <Printer className="w-4 h-4 mr-2" />
                  Generate Gate Pass
                </Button>

              </div>

            </div>
          )}

        </DialogContent>
      </Dialog>

    </div>
  );
}