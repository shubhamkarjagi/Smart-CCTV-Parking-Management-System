// Mock data for the dashboard

export const mockStats = {
  totalUsers: 245,
  twoWheelers: 156,
  fourWheelers: 89,
  unknownDetections: 12,
  todayEntries: 87,
};

export const mockActivityData = [
  { date: '22 Mar', inTime: 45, outTime: 38 },
  { date: '23 Mar', inTime: 52, outTime: 48 },
  { date: '24 Mar', inTime: 48, outTime: 44 },
  { date: '25 Mar', inTime: 61, outTime: 55 },
  { date: '26 Mar', inTime: 55, outTime: 52 },
  { date: '27 Mar', inTime: 67, outTime: 61 },
  { date: '28 Mar', inTime: 58, outTime: 45 },
];

export const mockTwoWheelerData = [
  { date: '22 Mar', inTime: 28, outTime: 24 },
  { date: '23 Mar', inTime: 32, outTime: 30 },
  { date: '24 Mar', inTime: 30, outTime: 28 },
  { date: '25 Mar', inTime: 38, outTime: 35 },
  { date: '26 Mar', inTime: 34, outTime: 32 },
  { date: '27 Mar', inTime: 42, outTime: 38 },
  { date: '28 Mar', inTime: 36, outTime: 28 },
];

export const mockFourWheelerData = [
  { date: '22 Mar', inTime: 12, outTime: 10 },
  { date: '23 Mar', inTime: 15, outTime: 13 },
  { date: '24 Mar', inTime: 13, outTime: 12 },
  { date: '25 Mar', inTime: 18, outTime: 16 },
  { date: '26 Mar', inTime: 16, outTime: 15 },
  { date: '27 Mar', inTime: 19, outTime: 18 },
  { date: '28 Mar', inTime: 17, outTime: 13 },
];

export const mockPersonData = [
  { date: '22 Mar', inTime: 5, outTime: 4 },
  { date: '23 Mar', inTime: 5, outTime: 5 },
  { date: '24 Mar', inTime: 5, outTime: 4 },
  { date: '25 Mar', inTime: 5, outTime: 4 },
  { date: '26 Mar', inTime: 5, outTime: 5 },
  { date: '27 Mar', inTime: 6, outTime: 5 },
  { date: '28 Mar', inTime: 5, outTime: 4 },
];

export const mockLogs = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    vehicleNumber: 'MH 12 AB 1234',
    type: '2W' as const,
    inTime: '09:15 AM',
    outTime: '06:30 PM',
    status: 'Exited' as const,
  },
  {
    id: '2',
    name: 'Priya Sharma',
    vehicleNumber: 'MH 14 CD 5678',
    type: '4W' as const,
    inTime: '08:45 AM',
    outTime: '',
    status: 'Active' as const,
  },
  {
    id: '3',
    name: 'Amit Patel',
    vehicleNumber: 'GJ 01 EF 9012',
    type: '2W' as const,
    inTime: '10:20 AM',
    outTime: '05:45 PM',
    status: 'Exited' as const,
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    vehicleNumber: '-',
    type: 'Person' as const,
    inTime: '11:00 AM',
    outTime: '',
    status: 'Active' as const,
  },
  {
    id: '5',
    name: 'Vikram Singh',
    vehicleNumber: 'DL 08 GH 3456',
    type: '4W' as const,
    inTime: '09:30 AM',
    outTime: '04:15 PM',
    status: 'Exited' as const,
  },
  {
    id: '6',
    name: 'Anjali Mehta',
    vehicleNumber: 'MH 12 IJ 7890',
    type: '2W' as const,
    inTime: '08:00 AM',
    outTime: '',
    status: 'Active' as const,
  },
  {
    id: '7',
    name: 'Rahul Gupta',
    vehicleNumber: 'UP 16 KL 2345',
    type: '4W' as const,
    inTime: '10:45 AM',
    outTime: '07:00 PM',
    status: 'Exited' as const,
  },
  {
    id: '8',
    name: 'Deepika Rao',
    vehicleNumber: 'KA 03 MN 6789',
    type: '2W' as const,
    inTime: '09:00 AM',
    outTime: '',
    status: 'Active' as const,
  },
  {
    id: '9',
    name: 'Suresh Iyer',
    vehicleNumber: 'TN 09 OP 0123',
    type: '4W' as const,
    inTime: '08:15 AM',
    outTime: '05:30 PM',
    status: 'Exited' as const,
  },
  {
    id: '10',
    name: 'Kavita Desai',
    vehicleNumber: '-',
    type: 'Person' as const,
    inTime: '10:00 AM',
    outTime: '03:45 PM',
    status: 'Exited' as const,
  },
];

export const mockUnknownAlerts = [
  {
    id: '1',
    imageUrl: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400',
    timestamp: '28 Mar 2026, 02:15 PM',
    response: 'I am here to deliver a package to apartment 305.',
  },
  {
    id: '2',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
    timestamp: '28 Mar 2026, 11:30 AM',
    response: 'I am visiting my friend John in Block B.',
  },
  {
    id: '3',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    timestamp: '27 Mar 2026, 04:20 PM',
    response: 'I am a technician here to fix the internet connection.',
  },
];

export const mockUsers = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@example.com',
    mobile: '+91 98765 43210',
    vehicleType: '2W',
    vehicleNumber: 'MH 12 AB 1234',
    status: 'Active',
    registeredDate: '15 Jan 2026',
  },
  {
    id: '2',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    mobile: '+91 98765 43211',
    vehicleType: '4W',
    vehicleNumber: 'MH 14 CD 5678',
    status: 'Active',
    registeredDate: '18 Jan 2026',
  },
  {
    id: '3',
    name: 'Amit Patel',
    email: 'amit.patel@example.com',
    mobile: '+91 98765 43212',
    vehicleType: '2W',
    vehicleNumber: 'GJ 01 EF 9012',
    status: 'Active',
    registeredDate: '20 Jan 2026',
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@example.com',
    mobile: '+91 98765 43213',
    vehicleType: 'None',
    vehicleNumber: '-',
    status: 'Active',
    registeredDate: '22 Jan 2026',
  },
  {
    id: '5',
    name: 'Vikram Singh',
    email: 'vikram.singh@example.com',
    mobile: '+91 98765 43214',
    vehicleType: '4W',
    vehicleNumber: 'DL 08 GH 3456',
    status: 'Inactive',
    registeredDate: '25 Jan 2026',
  },
];

export const mockSystemUsers = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    email: 'rajesh@gmail.com',
    role: 'Admin',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    email: 'priya@gmail.com',
    role: 'Security',
  },
  {
    id: 3,
    name: 'Amit Patel',
    email: 'amit@gmail.com',
    role: 'Manager',
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    email: 'sneha@gmail.com',
    role: 'Operator',
  },
  {
    id: 5,
    name: 'Vikram Singh',
    email: 'vikram@gmail.com',
    role: 'Security',
  },
];
