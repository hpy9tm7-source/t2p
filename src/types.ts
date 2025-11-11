export interface GenerationParams {
  model: string;
  size: string;
  style: string;
  quality?: string;
  steps?: number;
}

export interface PromptVariant {
  id: string;
  text: string;
  description?: string;
}

export interface OCRData {
  id: string;
  text: string;
  extractedAt: string;
  confidence?: number;
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  params: GenerationParams;
  createdAt: string;
  ocrDataId?: string;
}

export interface GenerationRequest {
  prompt: string;
  params: GenerationParams;
  ocrDataId?: string;
}

export interface GenerationResponse {
  id: string;
  url: string;
  status: 'pending' | 'completed' | 'failed';
  error?: string;
}