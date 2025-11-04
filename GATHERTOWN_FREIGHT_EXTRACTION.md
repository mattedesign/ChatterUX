# Gather Town Freight Document Extraction App

## Overview

This application combines Gather Town's virtual collaboration space with automated freight document extraction capabilities. Users can interact in a virtual environment while processing and extracting data from freight carrier documents such as Bills of Lading, Delivery Receipts, and Shipping Manifests.

## Features

### 1. Virtual Collaboration Space
- **Interactive Map**: Visual representation of a Gather Town space where users can see active participants
- **Real-time User Tracking**: Display of active users with colored avatars
- **Workstation Display**: Visual representation of document processing areas

### 2. Document Processing
The app supports automated extraction from multiple freight document types:

#### Supported Document Types
- **Bill of Lading (BOL)**: Standard freight shipping documents
- **Delivery Receipts**: Proof of delivery documentation
- **Shipping Manifests**: Complete shipment details

#### Extracted Fields
- BOL/Document Number
- Carrier Name
- Origin Address
- Destination Address
- Ship Date
- Delivery Date
- Weight
- Number of Pieces
- Freight Charges

### 3. Processing Workflow

1. **Upload**: Users can upload documents via drag-and-drop or file selection
2. **Processing**: Real-time progress indicator showing extraction stages:
   - Document upload
   - OCR processing
   - Text extraction
   - AI analysis
   - Data validation
3. **Results**: Structured display of all extracted data with confidence scores

### 4. Sample Documents
The app includes three sample document types for testing:
- Bill of Lading (98% confidence)
- Delivery Receipt (95% confidence)
- Shipping Manifest (87% confidence - partial extraction)

## User Interface

### Layout
The interface is organized into three main sections:

1. **Left Panel**: Virtual Space
   - Interactive Gather Town map
   - Active user list with online status
   - Visual representation of workstations

2. **Center Panel**: Document Processing
   - Upload tab for document submission
   - Samples tab for testing with pre-loaded documents
   - Real-time processing progress
   - Processing stage indicators

3. **Bottom Section**: Extraction Results
   - Grid display of all extracted fields
   - Confidence score badge
   - Status indicators (complete/partial)
   - Export options (JSON, CSV)

### Color Scheme
- Dark theme with purple and slate colors
- User avatars in distinct colors (red, cyan, yellow)
- Status indicators:
  - Green: Successful extraction / Online users
  - Amber: Partial extraction / Warnings
  - Purple: Primary actions and highlights

## Technical Implementation

### Component Structure
```
FreightExtractionApp
├── Virtual Space Panel
│   ├── Gather Town Map
│   └── Active Users List
├── Document Processing Panel
│   ├── Upload Tab
│   ├── Samples Tab
│   └── Progress Indicator
└── Results Display
    ├── Extracted Data Grid
    ├── Status Indicators
    └── Export Actions
```

### Key Technologies
- React with TypeScript
- Shadcn UI components (Card, Button, Tabs, Progress, Badge)
- Lucide React icons
- Tailwind CSS for styling
- Simulated AI extraction (demonstrative)

### Data Structure
```typescript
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
```

## Usage

### Running the App
```bash
npm run dev
```

### Testing Document Extraction

1. **Using Sample Documents**:
   - Navigate to the "Sample Documents" tab
   - Click on any sample document type
   - Click "Extract Document Data"
   - View the extracted results

2. **Uploading Your Own Documents**:
   - Go to the "Upload Document" tab
   - Drag and drop a file or click to browse
   - Select a PDF, JPG, or PNG file
   - Click "Extract Document Data"
   - Wait for processing to complete
   - Review extracted data and confidence scores

### Export Options
After successful extraction, you can export the data in multiple formats:
- **Export to JSON**: Machine-readable format for API integration
- **Export to CSV**: Spreadsheet-compatible format for analysis

## Future Enhancements

Potential areas for expansion:
1. Real Gather Town API integration
2. Actual OCR and AI model integration
3. Multi-user collaborative document review
4. Document history and audit trail
5. Custom field mapping and validation rules
6. Integration with freight management systems
7. Real-time collaboration features (comments, annotations)
8. Document comparison and version control
9. Automated workflow triggers
10. Analytics and reporting dashboard

## Notes

- This is a demonstration application showing the concept of combining virtual collaboration with document processing
- The extraction results are simulated for demonstration purposes
- In production, this would integrate with actual OCR services (e.g., Tesseract, Google Cloud Vision, AWS Textract)
- Real Gather Town integration would require the Gather Town API and proper authentication

## License

This component is part of the ChatterUX project.
