import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { AlertTriangle, Eye, X } from 'lucide-react';
import { mockUnknownAlerts } from '../data/mockData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function UnknownAlerts() {
  const [selectedAlert, setSelectedAlert] = useState<any>(null);
  const [alerts, setAlerts] = useState(mockUnknownAlerts);

  const handleApprove = () => {
    if (!selectedAlert) return;

    alert("Alert Approved");

    setAlerts(
      alerts.filter((alert) => alert.id !== selectedAlert.id)
    );

    setSelectedAlert(null);
  };

  const handleReject = () => {
    if (!selectedAlert) return;

    alert("Alert Rejected");

    setAlerts(
      alerts.filter((alert) => alert.id !== selectedAlert.id)
    );

    setSelectedAlert(null);
  };
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Unknown Alerts</h1>
          <p className="text-gray-600 mt-1">Review detections in List View</p>
        </div>
        <Badge variant="destructive" className="text-base px-4 py-2">
          {mockUnknownAlerts.length} Active Alerts
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: List View */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Alert List</h2>
          {mockUnknownAlerts.map((alert) => (
            <div 
              key={alert.id}
              onClick={() => setSelectedAlert(alert)}
              className={`flex items-center p-3 gap-4 rounded-lg border cursor-pointer transition-all ${
                selectedAlert?.id === alert.id ? 'border-cyan-500 bg-cyan-50' : 'bg-white hover:border-gray-300'
              }`}
            >
              <div className="w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
                <ImageWithFallback src={alert.imageUrl} alt="Thumbnail" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <p className="font-medium text-gray-900">Unknown Person Detected</p>
                  <span className="text-xs text-gray-500">{alert.timestamp}</span>
                </div>
                <p className="text-sm text-gray-600 truncate max-w-xs">{alert.response || "No response recorded"}</p>
              </div>
              <Button size="sm" variant="ghost" className="text-cyan-600">
                <Eye className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        {/* Right Side: Detailed View */}
        <div className="lg:col-span-1">
          {selectedAlert ? (
            <Card className="sticky top-6 border-cyan-200">
              <CardHeader className="pb-3 flex flex-row items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                  Alert Details
                </CardTitle>
                <button onClick={() => setSelectedAlert(null)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg overflow-hidden border">
                  <ImageWithFallback 
                    src={selectedAlert.imageUrl} 
                    className="w-full h-48 object-cover" 
                  />
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">ID:</span>
                    <span className="font-medium">{selectedAlert.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Time:</span>
                    <span className="font-medium">{selectedAlert.timestamp}</span>
                  </div>
                  <div className="pt-2 border-t">
                    <p className="text-xs text-gray-500 mb-1">Visitor Response:</p>
                    <p className="text-gray-700 italic">"{selectedAlert.response || "None"}"</p>
                  </div>
                </div>
                <Button
  className="flex-1 bg-cyan-500 hover:bg-cyan-600"
  onClick={handleApprove}
>
  Approve
</Button>

<Button
  variant="outline"
  className="flex-1 border-red-200 text-red-600"
  onClick={handleReject}
>
  Reject
</Button>
              </CardContent>
            </Card>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center border-2 border-dashed rounded-xl bg-gray-50 text-gray-400 p-6 text-center">
              <Eye className="w-12 h-12 mb-2 opacity-20" />
              <p>Select an alert from the list to view full details and image.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}