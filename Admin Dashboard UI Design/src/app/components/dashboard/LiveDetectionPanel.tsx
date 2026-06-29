import { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Video, AlertCircle } from 'lucide-react';

interface LiveDetectionPanelProps {
  detectedObject: string;
  status: 'Known' | 'Unknown';
  timestamp: string;
}

export function LiveDetectionPanel({ detectedObject, status, timestamp }: LiveDetectionPanelProps) {
  const videoRef = useRef<HTMLImageElement>(null);
  const [streamError, setStreamError] = useState(false);

  useEffect(() => {
    const connectToStream = () => {
      if (videoRef.current) {
        videoRef.current.src = 'http://127.0.0.1:8000/api/video-feed';
        videoRef.current.onload = () => setStreamError(false);
        videoRef.current.onerror = () => setStreamError(true);
      }
    };

    connectToStream();

    // Reconnect every 30 seconds in case of stream issues
    const interval = setInterval(connectToStream, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Detection</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Camera Preview */}
        <div className="relative bg-gray-900 rounded-lg aspect-video flex items-center justify-center overflow-hidden">
          {streamError ? (
            <div className="text-center text-white">
              <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-2" />
              <p className="text-sm">Camera Offline</p>
              <p className="text-xs text-gray-400">MAIN GATE CAMERA OFFLINE</p>
            </div>
          ) : (
            <img
              ref={videoRef}
              alt="Live Camera Feed"
              className="w-full h-full object-cover"
              style={{ display: streamError ? 'none' : 'block' }}
            />
          )}
          <div className="absolute top-3 right-3">
            <span className="flex items-center gap-2 bg-red-500 text-white text-xs px-3 py-1 rounded-full">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              LIVE
            </span>
          </div>
        </div>

        {/* Detection Info */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Detected Object:</span>
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              {detectedObject}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Status:</span>
            <Badge 
              variant={status === 'Known' ? 'default' : 'destructive'}
              className={status === 'Known' ? 'bg-green-500' : ''}
            >
              {status}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Timestamp:</span>
            <span className="text-sm font-medium">{timestamp}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
