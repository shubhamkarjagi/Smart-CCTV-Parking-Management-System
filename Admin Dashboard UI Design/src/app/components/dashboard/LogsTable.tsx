import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Search } from 'lucide-react';
import { Button } from '../ui/button';

export function LogsTable({ logs }: { logs: any[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  
  // सरांच्या सूचनेनुसार टॅब फिल्टर्स (2W, 4W, Person)
  const [vehicleTypeFilter, setVehicleTypeFilter] = useState<'all' | '2W' | '4W' | 'Person'>('all');
  const [movementFilter, setMovementFilter] = useState<'all' | 'In' | 'Out'>('all');

  const itemsPerPage = 8;
  const [currentPage, setCurrentPage] = useState(1);

  const filteredLogs = logs.filter(log => {
    const matchesSearch = 
      log.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (log.vehicleNumber && log.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()));
    
    // तुमच्या डेटाबेसमधील शॉर्टकटनुसार मॅपिंग (2W, 4W, Person)
    const matchesVehicleType = vehicleTypeFilter === 'all' || log.vehicleType === vehicleTypeFilter;
    
    // In/Out फिल्टर लॉजिक
    // जर In वर क्लिक केले तर ज्यांच्याकडे In Time आहे ते दिसतील, Out वर क्लिक केले तर Out Time असलेले
    const matchesMovement = movementFilter === 'all' || 
      (movementFilter === 'In' && log.inTime && log.inTime !== '-') ||
      (movementFilter === 'Out' && log.outTime && log.outTime !== '-');

    return matchesSearch && matchesVehicleType && matchesMovement;
  });

  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedLogs = filteredLogs.slice(startIndex, startIndex + itemsPerPage);

  return (
    <Card className="w-full">
      <CardHeader className="space-y-4">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <CardTitle>Entry/Exit Logs</CardTitle>
          
          <div className="flex flex-wrap gap-3 items-center">
            {/* Vehicle & Person Type Tabs */}
            <div className="flex bg-gray-100 p-1 rounded-lg border">
              <Button 
                variant={vehicleTypeFilter === 'all' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setVehicleTypeFilter('all')}
                className={vehicleTypeFilter === 'all' ? 'bg-cyan-600 text-white' : ''}
              >All</Button>
              <Button 
                variant={vehicleTypeFilter === '2W' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setVehicleTypeFilter('2W')}
                className={vehicleTypeFilter === '2W' ? 'bg-blue-600 text-white' : ''}
              >2W</Button>
              <Button 
                variant={vehicleTypeFilter === '4W' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setVehicleTypeFilter('4W')}
                className={vehicleTypeFilter === '4W' ? 'bg-indigo-600 text-white' : ''}
              >4W</Button>
              <Button 
                variant={vehicleTypeFilter === 'Person' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setVehicleTypeFilter('Person')}
                className={vehicleTypeFilter === 'Person' ? 'bg-orange-600 text-white' : ''}
              >Person</Button>
            </div>

            {/* In/Out Filters */}
            <div className="flex bg-gray-100 p-1 rounded-lg border">
              <Button 
                variant={movementFilter === 'In' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setMovementFilter('In')}
                className={movementFilter === 'In' ? 'bg-green-600 text-white' : ''}
              >In</Button>
              <Button 
                variant={movementFilter === 'Out' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setMovementFilter('Out')}
                className={movementFilter === 'Out' ? 'bg-red-600 text-white' : ''}
              >Out</Button>
            </div>
          </div>
        </div>

        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by name or vehicle number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Vehicle Number</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3 text-green-700">In Time</th>
                <th className="px-4 py-3 text-red-700">Out Time</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {paginatedLogs.length > 0 ? (
                paginatedLogs.map((log, index) => (
                  <tr key={index} className="hover:bg-slate-50 transition-colors border-b">
                    <td className="px-4 py-3 font-medium text-gray-900">{log.name}</td>
                    <td className="px-4 py-3 font-mono">{log.vehicleNumber || '-'}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        log.vehicleType === '2W' ? 'bg-blue-100 text-blue-700' : 
                        log.vehicleType === '4W' ? 'bg-indigo-100 text-indigo-700' : 
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {log.vehicleType}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-green-600 font-medium">{log.inTime || '-'}</td>
                    <td className="px-4 py-3 text-red-600 font-medium">{log.outTime || '-'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-gray-500 font-medium">
                    No logs found matching the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Buttons */}
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-gray-500">
            Showing {filteredLogs.length > 0 ? startIndex + 1 : 0} to {Math.min(startIndex + itemsPerPage, filteredLogs.length)} of {filteredLogs.length} entries
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>Prev</Button>
            <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0}>Next</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}