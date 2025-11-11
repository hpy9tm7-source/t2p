# Image Generation UI

A modern React-based web interface for generating images with prompt variants and parameter controls.

## Features

- **Prompt Variants**: Select from predefined prompt templates or create custom prompts
- **Generation Parameters**: Control model, size, style, quality, and steps
- **OCR Integration**: Link generated images back to originating OCR data
- **Image Gallery**: View, download, and share generated images
- **Loading States**: Visual feedback during image generation
- **Error Handling**: Comprehensive error messaging and validation
- **Responsive Design**: Works on desktop and mobile devices
- **Frontend Tests**: Comprehensive test coverage for form validation and UI rendering

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **UI Components**: Custom components with Tailwind-inspired CSS
- **Icons**: Lucide React
- **Testing**: Vitest + React Testing Library + Jest DOM
- **API Mock**: Express.js server for development

## Quick Start

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd generation-ui
```

2. Install dependencies:
```bash
npm install
```

### Development

Option 1: Run with mock API server (recommended):
```bash
npm run dev:full
```

Option 2: Run frontend only (requires separate API):
```bash
npm run dev
```

Option 3: Run only mock API server:
```bash
npm run mock-api
```

The application will be available at `http://localhost:5173` and the mock API at `http://localhost:3001`.

### Testing

Run all tests:
```bash
npm test
```

Run tests with UI:
```bash
npm run test:ui
```

Run tests with coverage:
```bash
npm run test:coverage
```

### Production Build

```bash
npm run build
npm run preview
```

## API Integration

The application expects the following API endpoint:

### POST /api/generate-image

**Request:**
```json
{
  "prompt": "A beautiful sunset over mountains",
  "params": {
    "model": "stable-diffusion-v1.5",
    "size": "1024x1024",
    "style": "realistic",
    "quality": "standard",
    "steps": 20
  },
  "ocrDataId": "optional-ocr-id"
}
```

**Response:**
```json
{
  "id": "img-123456",
  "url": "https://example.com/generated-image.png",
  "status": "completed"
}
```

## Project Structure

```
src/
├── components/
│   ├── GenerationForm.tsx      # Main generation form
│   └── ImageGallery.tsx        # Image gallery and display
├── test/
│   ├── GenerationForm.test.tsx # Form component tests
│   ├── ImageGallery.test.tsx   # Gallery component tests
│   └── App.test.tsx           # App integration tests
├── types.ts                    # TypeScript type definitions
├── App.tsx                     # Main application component
├── main.tsx                    # Application entry point
└── index.css                   # Global styles
```

## Component Features

### GenerationForm

- Prompt variant selection with descriptions
- Custom prompt input
- OCR data linking
- Parameter controls (model, size, style, quality, steps)
- Form validation
- Loading states
- Error handling

### ImageGallery

- Grid layout for generated images
- Hover actions (view, download, share)
- Modal for detailed image information
- Metadata display (creation date, parameters, OCR links)
- Download functionality
- Share functionality (Web Share API with clipboard fallback)

## Testing

The test suite covers:

- Form validation and submission
- Parameter controls and updates
- OCR data integration
- Image gallery rendering
- Download and share functionality
- Modal interactions
- Error handling
- Loading states

## Acceptance Criteria

✅ **Manual Test**: Manual testing produces generated image preview  
✅ **Automated Tests**: All frontend tests pass  
✅ **Form Validation**: Proper validation for required fields  
✅ **Parameter Controls**: All generation parameters functional  
✅ **Gallery Display**: Images render correctly with metadata  
✅ **Download/Share**: Image download and sharing work as expected  
✅ **OCR Integration**: OCR data linking and display functional  
✅ **Error Handling**: Comprehensive error messaging  
✅ **Loading States**: Visual feedback during operations

## Mock API

The included mock API server (`mock-api-server.js`) provides:

- `/api/generate-image` endpoint with simulated processing delay
- `/api/health` endpoint for health checks
- CORS support for development
- Realistic response timing (1-3 seconds)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Follow existing code style and patterns
2. Add tests for new features
3. Ensure all tests pass
4. Update documentation as needed

## License

MIT License