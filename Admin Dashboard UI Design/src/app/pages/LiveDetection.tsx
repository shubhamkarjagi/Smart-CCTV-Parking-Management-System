import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Camera } from 'lucide-react';

export default function LiveDetection() {

  const detections = [
    {
      id: '1',
      camera: 'Main Gate Camera',
      object: 'Bike',
      status: 'Known' as const,
      owner: 'Rajesh Kumar',
      vehicleNumber: 'MH 12 AB 1234',
      timestamp: '03:45:32 PM',
    },
    {
      id: '2',
      camera: 'Main Gate Camera',
      object: 'Car',
      status: 'Known' as const,
      owner: 'Priya Sharma',
      vehicleNumber: 'MH 14 CD 5678',
      timestamp: '03:44:18 PM',
    },
    {
      id: '3',
      camera: 'Main Gate Camera',
      object: 'Person',
      status: 'Unknown' as const,
      owner: '-',
      vehicleNumber: '-',
      timestamp: '03:42:55 PM',
    },
  ];

  return (
    <div className="p-6 space-y-6">

      {/* PAGE HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Live Detection
        </h1>

        <p className="text-gray-600 mt-1">
          Real-time Main Gate CCTV Monitoring
        </p>
      </div>

      {/* SINGLE CAMERA CARD */}
      <Card>

        <CardHeader>
          <div className="flex items-center justify-between">

            <CardTitle className="text-base flex items-center gap-2">
              <Camera className="w-4 h-4" />
              Main Gate Camera
            </CardTitle>

            <span className="flex items-center gap-2 bg-red-500 text-white text-xs px-3 py-1 rounded-full">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              LIVE
            </span>

          </div>
        </CardHeader>

        <CardContent>

          <div className="relative bg-black rounded-lg overflow-hidden">

            {/* LIVE STREAM */}
            <img
              src="http://127.0.0.1:8000/api/video-feed-1"
              alt="Main Gate Camera"
              className="w-full h-[500px] object-cover"
            />

            {/* FOOTER */}
            <div className="absolute bottom-3 left-3 right-3 bg-black/70 backdrop-blur-sm rounded p-2 text-white text-xs">

              <div className="flex justify-between items-center">

                <span>
                  {new Date().toLocaleString()}
                </span>

                <span className="text-green-400">
                  ● Recording
                </span>

              </div>

            </div>

          </div>

        </CardContent>

      </Card>

      {/* RECENT DETECTIONS */}
      <Card>

        <CardHeader>
          <CardTitle>
            Recent Detections
          </CardTitle>
        </CardHeader>

        <CardContent>

          <div className="space-y-3">

            {detections.map((detection) => (

              <div
                key={detection.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >

                <div className="flex items-center gap-4 flex-1">

                  <div className="p-3 rounded-lg bg-blue-100">
                    <Camera className="w-5 h-5 text-blue-600" />
                  </div>

                  <div className="flex-1">

                    <h4 className="font-medium text-gray-900">
                      {detection.camera}
                    </h4>

                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">

                      <span>
                        Detected:
                        <span className="font-medium ml-1">
                          {detection.object}
                        </span>
                      </span>

                      {detection.owner !== '-' && (
                        <>
                          <span>•</span>

                          <span>
                            Owner:
                            <span className="font-medium ml-1">
                              {detection.owner}
                            </span>
                          </span>

                          <span>•</span>

                          <span>
                            Vehicle:
                            <span className="font-medium ml-1">
                              {detection.vehicleNumber}
                            </span>
                          </span>
                        </>
                      )}

                    </div>

                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <Badge
                    variant={
                      detection.status === 'Known'
                        ? 'default'
                        : 'destructive'
                    }
                    className={
                      detection.status === 'Known'
                        ? 'bg-green-500'
                        : ''
                    }
                  >
                    {detection.status}
                  </Badge>

                  <span className="text-sm text-gray-500 min-w-24 text-right">
                    {detection.timestamp}
                  </span>

                </div>

              </div>

            ))}

          </div>

        </CardContent>

      </Card>

    </div>
  );
}