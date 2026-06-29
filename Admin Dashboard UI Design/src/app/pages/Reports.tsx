import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Download, FileText, Calendar, Filter } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function Reports() {
  const monthlyData = [
    { month: 'Jan', entries: 1240, exits: 1220 },
    { month: 'Feb', entries: 1380, exits: 1365 },
    { month: 'Mar', entries: 1520, exits: 1495 },
  ];

  const vehicleDistribution = [
    { name: '2-Wheeler', value: 156 },
    { name: '4-Wheeler', value: 89 },
    { name: 'Person', value: 34 },
  ];

  const COLORS = ['#06b6d4', '#1e40af', '#8b5cf6'];

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-600 mt-1">Generate and download system reports</p>
        </div>
        <Button className="bg-cyan-500 hover:bg-cyan-600 gap-2">
          <Download className="w-4 h-4" />
          Download Report
        </Button>
      </div>

      {/* Report Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Report Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="reportType">Report Type</Label>
              <Select defaultValue="all">
                <SelectTrigger id="reportType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Activities</SelectItem>
                  <SelectItem value="vehicles">Vehicles Only</SelectItem>
                  <SelectItem value="persons">Persons Only</SelectItem>
                  <SelectItem value="unknown">Unknown Alerts</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="startDate">Start Date</Label>
              <Input id="startDate" type="date" defaultValue="2026-03-01" />
            </div>

            <div>
              <Label htmlFor="endDate">End Date</Label>
              <Input id="endDate" type="date" defaultValue="2026-03-28" />
            </div>

            <div className="flex items-end">
              <Button className="w-full bg-cyan-500 hover:bg-cyan-600">
                Generate Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Activity Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Activity Report</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="entries" fill="#06b6d4" name="Entries" radius={[4, 4, 0, 0]} />
              <Bar dataKey="exits" fill="#1e40af" name="Exits" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Distribution and Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vehicle Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Current Distribution</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={vehicleDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {vehicleDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Quick Reports */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Reports</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start gap-3">
              <FileText className="w-4 h-4" />
              Daily Activity Report
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3">
              <Calendar className="w-4 h-4" />
              Weekly Summary Report
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3">
              <FileText className="w-4 h-4" />
              Monthly Analysis Report
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3">
              <Download className="w-4 h-4" />
              User Registration Report
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3">
              <Download className="w-4 h-4" />
              Unknown Alerts Report
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600">Total Entries (This Month)</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">1,520</p>
            <p className="text-xs text-green-600 mt-1">↑ 10.1% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600">Total Exits (This Month)</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">1,495</p>
            <p className="text-xs text-green-600 mt-1">↑ 9.5% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600">Peak Hour</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">9-10 AM</p>
            <p className="text-xs text-gray-600 mt-1">Avg: 45 entries/hour</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600">Unknown Alerts</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">48</p>
            <p className="text-xs text-orange-600 mt-1">Resolved: 42 / Pending: 6</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
