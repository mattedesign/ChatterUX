import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  Upload,
  FileText,
  Truck,
  Package,
  MapPin,
  Calendar,
  DollarSign,
  Weight,
  CheckCircle2,
  AlertCircle,
  Loader2
} from 'lucide-react';

interface ExtractedData {
  billOfLading: string;
  carrier: string;
  origin: string;
  destination: string;
  shipDate: string;
  deliveryDate: string;
  weight: string;
  pieces: number;
  freight: string;
  status: 'complete' | 'partial' | 'error';
  confidence: number;
}

interface GatherTownUser {
  id: string;
  name: string;
  x: number;
  y: number;
  color: string;
}

export const FreightExtractionApp: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState<ExtractedData | null>(null);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [activeUsers] = useState<GatherTownUser[]>([
    { id: '1', name: 'Alice', x: 100, y: 150, color: '#FF6B6B' },
    { id: '2', name: 'Bob', x: 300, y: 200, color: '#4ECDC4' },
    { id: '3', name: 'Charlie', x: 500, y: 150, color: '#FFE66D' },
  ]);

  // Sample extraction results for different document types
  const sampleExtractions: Record<string, ExtractedData> = {
    'bill-of-lading': {
      billOfLading: 'BOL-2024-11-0458',
      carrier: 'FreightMasters Inc.',
      origin: 'Los Angeles, CA 90001',
      destination: 'Chicago, IL 60601',
      shipDate: '2024-11-01',
      deliveryDate: '2024-11-05',
      weight: '18,500 lbs',
      pieces: 24,
      freight: '$2,450.00',
      status: 'complete',
      confidence: 98
    },
    'delivery-receipt': {
      billOfLading: 'DR-2024-11-0892',
      carrier: 'Swift Transport Co.',
      origin: 'Houston, TX 77001',
      destination: 'Miami, FL 33101',
      shipDate: '2024-10-28',
      deliveryDate: '2024-11-02',
      weight: '12,300 lbs',
      pieces: 16,
      freight: '$1,875.00',
      status: 'complete',
      confidence: 95
    },
    'shipping-manifest': {
      billOfLading: 'SM-2024-11-1234',
      carrier: 'National Freight Lines',
      origin: 'Seattle, WA 98101',
      destination: 'Boston, MA 02101',
      shipDate: '2024-11-03',
      deliveryDate: '2024-11-08',
      weight: '22,800 lbs',
      pieces: 32,
      freight: '$3,200.00',
      status: 'partial',
      confidence: 87
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setExtractedData(null);
    }
  };

  const simulateExtraction = async () => {
    setIsProcessing(true);
    setProcessingProgress(0);

    // Simulate processing stages
    const stages = [
      { progress: 20, delay: 500 },
      { progress: 45, delay: 800 },
      { progress: 70, delay: 600 },
      { progress: 90, delay: 400 },
      { progress: 100, delay: 300 },
    ];

    for (const stage of stages) {
      await new Promise(resolve => setTimeout(resolve, stage.delay));
      setProcessingProgress(stage.progress);
    }

    // Select a random sample extraction
    const samples = Object.values(sampleExtractions);
    const randomSample = samples[Math.floor(Math.random() * samples.length)];

    setExtractedData(randomSample);
    setIsProcessing(false);
  };

  const loadSampleDocument = (type: keyof typeof sampleExtractions) => {
    setSelectedFile(new File([''], `sample-${type}.pdf`, { type: 'application/pdf' }));
    setExtractedData(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
            <Truck className="w-10 h-10" />
            Gather Town - Freight Document Extraction
          </h1>
          <p className="text-purple-200">Automated AI-powered extraction of freight carrier documents</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel - Gather Town Space */}
          <Card className="lg:col-span-1 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Virtual Space</h2>

            {/* Gather Town Map */}
            <div className="relative bg-gradient-to-br from-green-900/30 to-blue-900/30 rounded-lg h-64 mb-4 border-2 border-purple-500/20">
              <div className="absolute inset-0 grid grid-cols-8 grid-rows-6 opacity-10">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div key={i} className="border border-white/20" />
                ))}
              </div>

              {/* Workstation */}
              <div className="absolute top-16 left-16 w-24 h-16 bg-amber-600/40 rounded border-2 border-amber-400/60 flex items-center justify-center">
                <FileText className="w-6 h-6 text-amber-200" />
              </div>

              {/* Users */}
              {activeUsers.map((user) => (
                <div
                  key={user.id}
                  className="absolute w-12 h-12 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-lg transition-all duration-300"
                  style={{
                    backgroundColor: user.color,
                    left: user.x,
                    top: user.y,
                    border: '3px solid rgba(255,255,255,0.3)'
                  }}
                >
                  {user.name[0]}
                </div>
              ))}
            </div>

            {/* Active Users */}
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-purple-200">Active Users ({activeUsers.length})</h3>
              {activeUsers.map((user) => (
                <div key={user.id} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: user.color }}
                  />
                  <span className="text-sm text-white">{user.name}</span>
                  <Badge variant="outline" className="ml-auto text-xs border-green-500/50 text-green-400">
                    Online
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Center Panel - Document Upload */}
          <Card className="lg:col-span-2 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm p-6">
            <Tabs defaultValue="upload" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 bg-slate-700/50">
                <TabsTrigger value="upload">Upload Document</TabsTrigger>
                <TabsTrigger value="samples">Sample Documents</TabsTrigger>
              </TabsList>

              <TabsContent value="upload" className="space-y-6">
                {/* File Upload */}
                <div className="border-2 border-dashed border-purple-500/30 rounded-lg p-8 text-center hover:border-purple-500/60 transition-colors">
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileSelect}
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Upload className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                    <p className="text-white font-medium mb-2">
                      {selectedFile ? selectedFile.name : 'Upload Freight Document'}
                    </p>
                    <p className="text-purple-200 text-sm">
                      Bill of Lading, Delivery Receipt, or Shipping Manifest
                    </p>
                  </label>
                </div>

                {/* Process Button */}
                {selectedFile && !extractedData && (
                  <Button
                    onClick={simulateExtraction}
                    disabled={isProcessing}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6 text-lg"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Processing Document...
                      </>
                    ) : (
                      <>
                        <FileText className="w-5 h-5 mr-2" />
                        Extract Document Data
                      </>
                    )}
                  </Button>
                )}

                {/* Processing Progress */}
                {isProcessing && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-purple-200">Analyzing document...</span>
                      <span className="text-purple-400">{processingProgress}%</span>
                    </div>
                    <Progress value={processingProgress} className="h-2" />
                    <div className="text-xs text-purple-300 space-y-1">
                      {processingProgress > 0 && <p>✓ Document uploaded</p>}
                      {processingProgress > 20 && <p>✓ OCR processing</p>}
                      {processingProgress > 45 && <p>✓ Text extraction</p>}
                      {processingProgress > 70 && <p>✓ AI analysis</p>}
                      {processingProgress > 90 && <p>✓ Data validation</p>}
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="samples" className="space-y-4">
                <p className="text-purple-200 text-sm mb-4">Select a sample document to test the extraction:</p>

                <div className="grid gap-3">
                  <Button
                    onClick={() => loadSampleDocument('bill-of-lading')}
                    variant="outline"
                    className="w-full justify-start text-left h-auto py-4 border-purple-500/30 hover:bg-purple-500/10"
                  >
                    <FileText className="w-5 h-5 mr-3 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-white">Bill of Lading</div>
                      <div className="text-xs text-purple-300">Standard freight shipping document</div>
                    </div>
                  </Button>

                  <Button
                    onClick={() => loadSampleDocument('delivery-receipt')}
                    variant="outline"
                    className="w-full justify-start text-left h-auto py-4 border-purple-500/30 hover:bg-purple-500/10"
                  >
                    <Package className="w-5 h-5 mr-3 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-white">Delivery Receipt</div>
                      <div className="text-xs text-purple-300">Proof of delivery documentation</div>
                    </div>
                  </Button>

                  <Button
                    onClick={() => loadSampleDocument('shipping-manifest')}
                    variant="outline"
                    className="w-full justify-start text-left h-auto py-4 border-purple-500/30 hover:bg-purple-500/10"
                  >
                    <Truck className="w-5 h-5 mr-3 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-white">Shipping Manifest</div>
                      <div className="text-xs text-purple-300">Complete shipment details</div>
                    </div>
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </div>

        {/* Extracted Data Display */}
        {extractedData && (
          <Card className="mt-6 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm p-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-green-400" />
                Extraction Complete
              </h2>
              <Badge
                variant={extractedData.status === 'complete' ? 'default' : 'secondary'}
                className={
                  extractedData.status === 'complete'
                    ? 'bg-green-600 text-white'
                    : 'bg-amber-600 text-white'
                }
              >
                {extractedData.confidence}% Confidence
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* BOL Number */}
              <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
                <div className="flex items-center gap-2 text-purple-300 text-sm mb-2">
                  <FileText className="w-4 h-4" />
                  BOL Number
                </div>
                <div className="text-white font-semibold">{extractedData.billOfLading}</div>
              </div>

              {/* Carrier */}
              <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
                <div className="flex items-center gap-2 text-purple-300 text-sm mb-2">
                  <Truck className="w-4 h-4" />
                  Carrier
                </div>
                <div className="text-white font-semibold">{extractedData.carrier}</div>
              </div>

              {/* Origin */}
              <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
                <div className="flex items-center gap-2 text-purple-300 text-sm mb-2">
                  <MapPin className="w-4 h-4" />
                  Origin
                </div>
                <div className="text-white font-semibold text-sm">{extractedData.origin}</div>
              </div>

              {/* Destination */}
              <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
                <div className="flex items-center gap-2 text-purple-300 text-sm mb-2">
                  <MapPin className="w-4 h-4" />
                  Destination
                </div>
                <div className="text-white font-semibold text-sm">{extractedData.destination}</div>
              </div>

              {/* Ship Date */}
              <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
                <div className="flex items-center gap-2 text-purple-300 text-sm mb-2">
                  <Calendar className="w-4 h-4" />
                  Ship Date
                </div>
                <div className="text-white font-semibold">{extractedData.shipDate}</div>
              </div>

              {/* Delivery Date */}
              <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
                <div className="flex items-center gap-2 text-purple-300 text-sm mb-2">
                  <Calendar className="w-4 h-4" />
                  Delivery Date
                </div>
                <div className="text-white font-semibold">{extractedData.deliveryDate}</div>
              </div>

              {/* Weight */}
              <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
                <div className="flex items-center gap-2 text-purple-300 text-sm mb-2">
                  <Weight className="w-4 h-4" />
                  Weight / Pieces
                </div>
                <div className="text-white font-semibold">{extractedData.weight}</div>
                <div className="text-purple-300 text-sm">{extractedData.pieces} pieces</div>
              </div>

              {/* Freight Charges */}
              <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
                <div className="flex items-center gap-2 text-purple-300 text-sm mb-2">
                  <DollarSign className="w-4 h-4" />
                  Freight Charges
                </div>
                <div className="text-white font-semibold text-lg">{extractedData.freight}</div>
              </div>
            </div>

            {extractedData.status === 'partial' && (
              <div className="mt-4 flex items-start gap-2 bg-amber-900/20 border border-amber-600/30 rounded-lg p-4">
                <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-amber-300 font-medium">Partial Extraction</div>
                  <div className="text-amber-200 text-sm">
                    Some fields may require manual review. Lower confidence score due to document quality.
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 flex gap-3">
              <Button
                onClick={() => {
                  setExtractedData(null);
                  setSelectedFile(null);
                }}
                className="bg-purple-600 hover:bg-purple-700"
              >
                Extract Another Document
              </Button>
              <Button variant="outline" className="border-purple-500/30">
                Export to JSON
              </Button>
              <Button variant="outline" className="border-purple-500/30">
                Export to CSV
              </Button>
            </div>
          </Card>
        )}

        {/* Info Footer */}
        <Card className="mt-6 bg-slate-800/30 border-purple-500/20 backdrop-blur-sm p-4">
          <div className="text-center text-purple-200 text-sm">
            <p>This Gather Town app demonstrates real-time collaborative freight document extraction.</p>
            <p className="mt-1">Powered by AI-based OCR and document understanding models.</p>
          </div>
        </Card>
      </div>
    </div>
  );
};
