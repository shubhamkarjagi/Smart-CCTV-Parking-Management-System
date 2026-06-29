import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { AlertTriangle, Mic } from 'lucide-react';
import { toast } from 'sonner';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface UnknownAlertProps {
  imageUrl?: string;
  timestamp: string;
}

export function UnknownAlert({ imageUrl, timestamp }: UnknownAlertProps) {
  const [response, setResponse] = useState('');
  const [isListening, setIsListening] = useState(false);

  const handleSpeechToText = () => {
    setIsListening(true);
    // Simulate speech-to-text
    setTimeout(() => {
      setResponse('I am here to visit Mr. John Doe in Block A');
      setIsListening(false);
      toast.success('Voice recorded successfully');
    }, 2000);
  };

  const handleSave = () => {
    if (response.trim()) {
      toast.success('Response saved successfully');
      setResponse('');
    } else {
      toast.error('Please provide a response');
    }
  };

  return (
    <Card className="border-orange-200 bg-orange-50/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-orange-700">
          <AlertTriangle className="w-5 h-5" />
          Unknown Person Detected
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Unknown Person Image */}
        <div className="relative bg-gray-900 rounded-lg overflow-hidden">
          {imageUrl ? (
            <ImageWithFallback
              src={imageUrl}
              alt="Unknown person"
              className="w-full h-48 object-cover"
            />
          ) : (
            <div className="w-full h-48 flex items-center justify-center">
              <AlertTriangle className="w-16 h-16 text-gray-600" />
            </div>
          )}
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
            Unknown
          </div>
        </div>

        {/* Alert Message */}
        <div className="text-center py-4 bg-white rounded-lg border border-orange-200">
          <p className="text-2xl font-bold text-orange-600">Who are you?</p>
          <p className="text-sm text-gray-500 mt-1">{timestamp}</p>
        </div>

        {/* Speech-to-Text Area */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">Response</label>
            <Button
              size="sm"
              variant="outline"
              onClick={handleSpeechToText}
              disabled={isListening}
              className="gap-2"
            >
              <Mic className={`w-4 h-4 ${isListening ? 'text-red-500' : ''}`} />
              {isListening ? 'Listening...' : 'Voice Input'}
            </Button>
          </div>
          <Textarea
            placeholder="Speak or type response..."
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            rows={3}
            className="resize-none"
          />
        </div>

        {/* Save Button */}
        <Button 
          onClick={handleSave} 
          className="w-full bg-orange-500 hover:bg-orange-600"
        >
          Save Response
        </Button>
      </CardContent>
    </Card>
  );
}
