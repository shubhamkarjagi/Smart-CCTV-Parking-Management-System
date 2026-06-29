import { useState, useEffect } from 'react';
import { Users, Bike, Car, AlertTriangle, TrendingUp } from 'lucide-react';
import { StatsCard } from '../components/dashboard/StatsCard';
import { ActivityChart } from '../components/dashboard/ActivityChart';
// VehicleTracking इथून काढून टाकले आहे
import { UserRegistration } from '../components/dashboard/UserRegistration';
import { LiveDetectionPanel } from '../components/dashboard/LiveDetectionPanel';
import { UnknownAlert } from '../components/dashboard/UnknownAlert';
import { LogsTable } from '../components/dashboard/LogsTable';
import {
  mockStats,
  mockActivityData,
  // न लागणारा डेटा इथून काढून टाकला आहे
  mockLogs,
} from '../data/mockData';

interface DashboardStats {
  totalVehicles: number;
  twoWheelers: number;
  fourWheelers: number;
  currentlyParked: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/dashboard-stats');
        if (!response.ok) {
          throw new Error('Failed to fetch dashboard stats');
        }
        const data = await response.json();
        setStats(data);
      } catch (err) {
        console.error('Error fetching stats:', err);
        setError('Failed to load dashboard data');
        // Fallback to mock data if API fails
        setStats({
          totalVehicles: mockStats.twoWheelers + mockStats.fourWheelers,
          twoWheelers: mockStats.twoWheelers,
          fourWheelers: mockStats.fourWheelers,
          currentlyParked: mockStats.todayEntries
        });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Dashboard</h1>
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (error && !stats) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Dashboard</h1>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Smart CCTV Parking Management System</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatsCard
          title="Total Vehicles"
          value={stats?.totalVehicles || mockStats.twoWheelers + mockStats.fourWheelers}
          icon={Users}
          color="cyan"
          trend="Real-time data"
        />
        <StatsCard
          title="2-Wheeler Count"
          value={stats?.twoWheelers || mockStats.twoWheelers}
          icon={Bike}
          color="blue"
          trend="Real-time data"
        />
        <StatsCard
          title="4-Wheeler Count"
          value={stats?.fourWheelers || mockStats.fourWheelers}
          icon={Car}
          color="purple"
          trend="Real-time data"
        />
        <StatsCard
          title="Currently Parked"
          value={stats?.currentlyParked || mockStats.todayEntries}
          icon={AlertTriangle}
          color="orange"
          trend="Live count"
        />
        <StatsCard
          title="Today Entry Count"
          value={mockStats.todayEntries}
          icon={TrendingUp}
          color="green"
          trend="Currently active: 34"
        />
      </div>

      {/* Activity Chart - मुख्य मोठा ग्राफ आपण ठेवला आहे */}
      <ActivityChart data={mockActivityData} />

      {/* खालील ३ ग्राफ्स (2W, 4W, Person) इथून काढून टाकले आहेत */}

      {/* User Registration & Live Detection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <UserRegistration />
        <LiveDetectionPanel
          detectedObject="Bike"
          status="Known"
          timestamp="28 Mar 2026, 03:45 PM"
        />
      </div>

      {/* Unknown Alert */}
      <UnknownAlert
        imageUrl="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400"
        timestamp="28 Mar 2026, 02:15 PM"
      />

      {/* Logs Table */}
      <LogsTable logs={mockLogs} />
    </div>
  );
}