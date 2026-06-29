import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface VehicleTrackingProps {
  title: string;
  data: Array<{
    date: string;
    inTime: number;
    outTime: number;
  }>;
  color?: string;
}

export function VehicleTracking({ title, data, color = '#06b6d4' }: VehicleTrackingProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title} - Last 7 Days</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="date" 
              stroke="#6b7280"
              style={{ fontSize: '11px' }}
            />
            <YAxis 
              stroke="#6b7280"
              style={{ fontSize: '11px' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="inTime" fill={color} name="In Time" radius={[4, 4, 0, 0]} />
            <Bar dataKey="outTime" fill="#94a3b8" name="Out Time" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
