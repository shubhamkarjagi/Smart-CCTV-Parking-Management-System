import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';

import {
  Search,
  UserCircle,
  Phone,
  Calendar,
} from 'lucide-react';

import { useState } from 'react';
import { mockLogs } from '../data/mockData';

export default function Person() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPerson, setSelectedPerson] = useState<any>(null);

  const personLogs = mockLogs.filter(
    (log) => log.type === 'Person'
  );

  const filteredLogs = personLogs.filter((log) =>
    log.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Person Tracking
        </h1>

        <p className="text-gray-600 mt-1">
          Track individuals without vehicles
        </p>
      </div>

      {/* Main Card */}
      <Card className="rounded-2xl border-0 shadow-sm">

        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-4">

            <CardTitle className="text-xl">
              Person Entries
            </CardTitle>

            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />

              <Input
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 rounded-xl"
              />
            </div>

          </div>
        </CardHeader>

        <CardContent>

          {/* LIST STYLE */}
          <div className="space-y-4">

            {filteredLogs.map((person) => (
              <Card
                key={person.id}
                className="cursor-pointer border hover:bg-purple-50 hover:shadow-md transition-all duration-300 rounded-2xl"
                onClick={() => setSelectedPerson(person)}
              >
                <CardContent className="p-5 flex items-center justify-between">

                  {/* Left Side */}
                  <div className="flex items-center gap-4">

                    <div className="p-3 rounded-full bg-purple-100">
                      <UserCircle className="w-7 h-7 text-purple-600" />
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">
                        {person.name}
                      </h3>

                      <p className="text-xs text-gray-500">
                        Click to view details
                      </p>
                    </div>

                  </div>

                  {/* Right Side */}
                  <Badge
                    variant={
                      person.status === 'Active'
                        ? 'default'
                        : 'secondary'
                    }
                    className={
                      person.status === 'Active'
                        ? 'bg-green-500'
                        : 'bg-gray-500'
                    }
                  >
                    {person.status}
                  </Badge>

                </CardContent>
              </Card>
            ))}

          </div>

        </CardContent>
      </Card>

      {/* POPUP MODAL */}
      <Dialog
        open={!!selectedPerson}
        onOpenChange={() => setSelectedPerson(null)}
      >
        <DialogContent className="sm:max-w-md rounded-3xl p-0 overflow-hidden border-0">

          {/* Top Header */}
          <DialogHeader className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6">
            <DialogTitle className="text-2xl font-bold">
              Person Details
            </DialogTitle>
          </DialogHeader>

          {selectedPerson && (
            <div className="p-6 space-y-6">

              {/* Profile */}
              <div className="flex flex-col items-center text-center">

                <div className="w-24 h-24 rounded-full bg-purple-100 flex items-center justify-center mb-4 shadow-lg">
                  <UserCircle className="w-14 h-14 text-purple-600" />
                </div>

                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedPerson.name}
                </h2>

                <Badge className="mt-2 bg-purple-100 text-purple-700 border-purple-200">
                  ID: {selectedPerson.id}
                </Badge>

              </div>

              {/* Details */}
              <div className="space-y-5 border-t pt-5">

                <div className="flex items-center gap-4">

                  <div className="bg-purple-100 p-3 rounded-full">
                    <Calendar className="w-5 h-5 text-purple-600" />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Record Time
                    </p>

                    <p className="font-medium text-gray-800">
                      {selectedPerson.inTime}
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <div className="bg-purple-100 p-3 rounded-full">
                    <Phone className="w-5 h-5 text-purple-600" />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Contact Number
                    </p>

                    <p className="font-medium text-gray-800">
                      9876543210
                    </p>
                  </div>

                </div>

              </div>

              {/* Button */}
              <div className="pt-2">

                <Button className="w-full bg-purple-600 hover:bg-purple-700 rounded-xl h-11">
                  Print Entry Pass
                </Button>

              </div>

            </div>
          )}

        </DialogContent>
      </Dialog>

    </div>
  );
}