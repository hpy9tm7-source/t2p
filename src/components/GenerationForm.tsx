import React, { useState } from 'react'
import { Wand2, Download, Share2, Eye, Loader2 } from 'lucide-react'
import { 
  GenerationParams, 
  PromptVariant, 
  OCRData, 
  GenerationRequest, 
  GenerationResponse,
  GeneratedImage 
} from '../types'

interface GenerationFormProps {
  onImageGenerated: (image: GeneratedImage) => void
}

const availableModels = [
  { id: 'stable-diffusion-v1.5', name: 'Stable Diffusion v1.5' },
  { id: 'stable-diffusion-xl', name: 'Stable Diffusion XL' },
  { id: 'dall-e-3', name: 'DALL-E 3' },
  { id: 'midjourney', name: 'Midjourney' }
]

const availableSizes = [
  { id: '512x512', name: '512×512' },
  { id: '768x768', name: '768×768' },
  { id: '1024x1024', name: '1024×1024' },
  { id: '1024x768', name: '1024×768 (Landscape)' },
  { id: '768x1024', name: '768×1024 (Portrait)' }
]

const availableStyles = [
  { id: 'realistic', name: 'Realistic' },
  { id: 'artistic', name: 'Artistic' },
  { id: 'anime', name: 'Anime' },
  { id: 'cartoon', name: 'Cartoon' },
  { id: 'photographic', name: 'Photographic' },
  { id: 'digital-art', name: 'Digital Art' }
]

const mockPromptVariants: PromptVariant[] = [
  { 
    id: '1', 
    text: 'A serene landscape with rolling hills and a golden sunset', 
    description: 'Classic nature scene' 
  },
  { 
    id: '2', 
    text: 'Futuristic city skyline at night with neon lights', 
    description: 'Cyberpunk aesthetic' 
  },
  { 
    id: '3', 
    text: 'Cozy cabin in the woods with warm lighting', 
    description: 'Peaceful retreat' 
  },
  { 
    id: '4', 
    text: 'Abstract geometric patterns with vibrant colors', 
    description: 'Modern art style' 
  }
]

const mockOCRData: OCRData[] = [
  { 
    id: 'ocr-1', 
    text: 'Mountain vista from vacation photos', 
    extractedAt: '2024-01-15T10:30:00Z',
    confidence: 0.95 
  },
  { 
    id: 'ocr-2', 
    text: 'Urban architecture study', 
    extractedAt: '2024-01-14T15:45:00Z',
    confidence: 0.88 
  }
]

export function GenerationForm({ onImageGenerated }: GenerationFormProps) {
  const [selectedPrompt, setSelectedPrompt] = useState<string>('')
  const [customPrompt, setCustomPrompt] = useState<string>('')
  const [params, setParams] = useState<GenerationParams>({
    model: 'stable-diffusion-v1.5',
    size: '1024x1024',
    style: 'realistic',
    quality: 'standard',
    steps: 20
  })
  const [selectedOCRId, setSelectedOCRId] = useState<string>('')
  const [isGenerating, setIsGenerating] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const finalPrompt = customPrompt.trim() || selectedPrompt.trim()
    if (!finalPrompt) {
      setError('Please select a prompt variant or enter a custom prompt')
      return
    }

    setIsGenerating(true)

    try {
      const request: GenerationRequest = {
        prompt: finalPrompt,
        params,
        ocrDataId: selectedOCRId || undefined
      }

      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result: GenerationResponse = await response.json()

      if (result.status === 'failed' || result.error) {
        throw new Error(result.error || 'Generation failed')
      }

      const generatedImage: GeneratedImage = {
        id: result.id,
        url: result.url,
        prompt: finalPrompt,
        params,
        createdAt: new Date().toISOString(),
        ocrDataId: selectedOCRId || undefined
      }

      onImageGenerated(generatedImage)
      setSuccess('Image generated successfully!')
      
      // Reset form
      setSelectedPrompt('')
      setCustomPrompt('')
      setSelectedOCRId('')

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred')
    } finally {
      setIsGenerating(false)
    }
  }

  const handlePromptVariantSelect = (variantId: string) => {
    const variant = mockPromptVariants.find(v => v.id === variantId)
    if (variant) {
      setSelectedPrompt(variant.text)
      setCustomPrompt('')
    }
  }

  const handleOCRSelect = (ocrId: string) => {
    const ocr = mockOCRData.find(o => o.id === ocrId)
    if (ocr) {
      setSelectedOCRId(ocrId)
      setCustomPrompt(ocr.text)
      setSelectedPrompt('')
    }
  }

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <Wand2 className="w-5 h-5" />
        Generate Image
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Prompt Variants Section */}
        <div>
          <label className="form-label">Prompt Variants</label>
          <div className="grid grid-cols-1 gap-2 mb-4">
            {mockPromptVariants.map(variant => (
              <button
                key={variant.id}
                type="button"
                onClick={() => handlePromptVariantSelect(variant.id)}
                className={`p-3 text-left border rounded-lg transition-colors ${
                  selectedPrompt === variant.text
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium text-sm">{variant.text}</div>
                {variant.description && (
                  <div className="text-xs text-gray-500 mt-1">{variant.description}</div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Prompt */}
        <div>
          <label htmlFor="custom-prompt" className="form-label">Custom Prompt</label>
          <textarea
            id="custom-prompt"
            value={customPrompt}
            onChange={(e) => {
              setCustomPrompt(e.target.value)
              setSelectedPrompt('')
            }}
            placeholder="Enter your custom prompt here..."
            className="form-textarea"
          />
        </div>

        {/* OCR Data Selection */}
        <div>
          <label className="form-label">Link to OCR Data (Optional)</label>
          <select
            value={selectedOCRId}
            onChange={(e) => handleOCRSelect(e.target.value)}
            className="form-select"
          >
            <option value="">Select OCR data...</option>
            {mockOCRData.map(ocr => (
              <option key={ocr.id} value={ocr.id}>
                {ocr.text} (Confidence: {Math.round((ocr.confidence || 0) * 100)}%)
              </option>
            ))}
          </select>
        </div>

        {/* Generation Parameters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="model" className="form-label">Model</label>
            <select
              id="model"
              value={params.model}
              onChange={(e) => setParams({ ...params, model: e.target.value })}
              className="form-select"
            >
              {availableModels.map(model => (
                <option key={model.id} value={model.id}>
                  {model.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="size" className="form-label">Size</label>
            <select
              id="size"
              value={params.size}
              onChange={(e) => setParams({ ...params, size: e.target.value })}
              className="form-select"
            >
              {availableSizes.map(size => (
                <option key={size.id} value={size.id}>
                  {size.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="style" className="form-label">Style</label>
            <select
              id="style"
              value={params.style}
              onChange={(e) => setParams({ ...params, style: e.target.value })}
              className="form-select"
            >
              {availableStyles.map(style => (
                <option key={style.id} value={style.id}>
                  {style.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="quality" className="form-label">Quality</label>
            <select
              id="quality"
              value={params.quality || 'standard'}
              onChange={(e) => setParams({ ...params, quality: e.target.value })}
              className="form-select"
            >
              <option value="standard">Standard</option>
              <option value="high">High</option>
              <option value="ultra">Ultra</option>
            </select>
          </div>

          <div>
            <label htmlFor="steps" className="form-label">Steps</label>
            <input
              id="steps"
              type="number"
              min="1"
              max="100"
              value={params.steps || 20}
              onChange={(e) => setParams({ ...params, steps: parseInt(e.target.value) || 20 })}
              className="form-input"
            />
          </div>
        </div>

        {/* Messages */}
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isGenerating}
          className="btn btn-primary w-full"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4 mr-2" />
              Generate Image
            </>
          )}
        </button>
      </form>
    </div>
  )
}