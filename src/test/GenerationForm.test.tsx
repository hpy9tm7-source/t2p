import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GenerationForm } from '../components/GenerationForm'
import { GeneratedImage } from '../types'
import { vi } from 'vitest'

const mockOnImageGenerated = vi.fn()

describe('GenerationForm', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders all form elements', () => {
    render(<GenerationForm onImageGenerated={mockOnImageGenerated} />)
    
    expect(screen.getByText('Generate Image')).toBeInTheDocument()
    expect(screen.getByLabelText('Custom Prompt')).toBeInTheDocument()
    expect(screen.getByLabelText('Model')).toBeInTheDocument()
    expect(screen.getByLabelText('Size')).toBeInTheDocument()
    expect(screen.getByLabelText('Style')).toBeInTheDocument()
    expect(screen.getByLabelText('Quality')).toBeInTheDocument()
    expect(screen.getByLabelText('Steps')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Select OCR data...')).toBeInTheDocument()
  })

  it('displays prompt variants', () => {
    render(<GenerationForm onImageGenerated={mockOnImageGenerated} />)
    
    expect(screen.getByText('A serene landscape with rolling hills and a golden sunset')).toBeInTheDocument()
    expect(screen.getByText('Futuristic city skyline at night with neon lights')).toBeInTheDocument()
    expect(screen.getByText('Cozy cabin in the woods with warm lighting')).toBeInTheDocument()
    expect(screen.getByText('Abstract geometric patterns with vibrant colors')).toBeInTheDocument()
  })

  it('selects prompt variant when clicked', async () => {
    const user = userEvent.setup()
    render(<GenerationForm onImageGenerated={mockOnImageGenerated} />)
    
    const firstVariant = screen.getByText('A serene landscape with rolling hills and a golden sunset')
    await user.click(firstVariant)
    
    expect(firstVariant.closest('button')).toHaveClass('border-blue-500')
  })

  it('allows custom prompt input', async () => {
    const user = userEvent.setup()
    render(<GenerationForm onImageGenerated={mockOnImageGenerated} />)
    
    const customPrompt = screen.getByLabelText('Custom Prompt')
    await user.type(customPrompt, 'A custom test prompt')
    
    expect(customPrompt).toHaveValue('A custom test prompt')
  })

  it('validates that either prompt variant or custom prompt is required', async () => {
    const user = userEvent.setup()
    render(<GenerationForm onImageGenerated={mockOnImageGenerated} />)
    
    const submitButton = screen.getByRole('button', { name: /generate image/i })
    await user.click(submitButton)
    
    expect(screen.getByText('Please select a prompt variant or enter a custom prompt')).toBeInTheDocument()
  })

  it('submits form with custom prompt successfully', async () => {
    const user = userEvent.setup()
    const mockResponse = {
      id: 'test-id',
      url: 'https://example.com/image.png',
      status: 'completed'
    }
    
    ;(fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse
    })
    
    render(<GenerationForm onImageGenerated={mockOnImageGenerated} />)
    
    const customPrompt = screen.getByLabelText('Custom Prompt')
    await user.type(customPrompt, 'Test prompt')
    
    const submitButton = screen.getByRole('button', { name: /generate image/i })
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith('/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: 'Test prompt',
          params: {
            model: 'stable-diffusion-v1.5',
            size: '1024x1024',
            style: 'realistic',
            quality: 'standard',
            steps: 20
          },
          ocrDataId: undefined
        })
      })
    })
    
    expect(mockOnImageGenerated).toHaveBeenCalledWith({
      id: 'test-id',
      url: 'https://example.com/image.png',
      prompt: 'Test prompt',
      params: {
        model: 'stable-diffusion-v1.5',
        size: '1024x1024',
        style: 'realistic',
        quality: 'standard',
        steps: 20
      },
      createdAt: expect.any(String),
      ocrDataId: undefined
    })
  })

  it('submits form with prompt variant successfully', async () => {
    const user = userEvent.setup()
    const mockResponse = {
      id: 'test-id',
      url: 'https://example.com/image.png',
      status: 'completed'
    }
    
    ;(fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse
    })
    
    render(<GenerationForm onImageGenerated={mockOnImageGenerated} />)
    
    const firstVariant = screen.getByText('A serene landscape with rolling hills and a golden sunset')
    await user.click(firstVariant)
    
    const submitButton = screen.getByRole('button', { name: /generate image/i })
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(mockOnImageGenerated).toHaveBeenCalledWith(
        expect.objectContaining({
          prompt: 'A serene landscape with rolling hills and a golden sunset'
        })
      )
    })
  })

  it('handles API errors gracefully', async () => {
    const user = userEvent.setup()
    
    ;(fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500
    })
    
    render(<GenerationForm onImageGenerated={mockOnImageGenerated} />)
    
    const customPrompt = screen.getByLabelText('Custom Prompt')
    await user.type(customPrompt, 'Test prompt')
    
    const submitButton = screen.getByRole('button', { name: /generate image/i })
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('HTTP error! status: 500')).toBeInTheDocument()
    })
  })

  it('updates generation parameters', async () => {
    const user = userEvent.setup()
    render(<GenerationForm onImageGenerated={mockOnImageGenerated} />)
    
    const modelSelect = screen.getByLabelText('Model')
    await user.selectOptions(modelSelect, 'dall-e-3')
    
    const sizeSelect = screen.getByLabelText('Size')
    await user.selectOptions(sizeSelect, '512x512')
    
    const styleSelect = screen.getByLabelText('Style')
    await user.selectOptions(styleSelect, 'anime')
    
    const qualitySelect = screen.getByLabelText('Quality')
    await user.selectOptions(qualitySelect, 'high')
    
    const stepsInput = screen.getByLabelText('Steps')
    expect(stepsInput).toHaveValue(20) // Initial value
    await user.clear(stepsInput)
    await user.type(stepsInput, '30')
    
    expect(modelSelect).toHaveValue('dall-e-3')
    expect(sizeSelect).toHaveValue('512x512')
    expect(styleSelect).toHaveValue('anime')
    expect(qualitySelect).toHaveValue('high')
    expect(stepsInput).toHaveValue(30)
  })

  it('selects OCR data and populates prompt', async () => {
    const user = userEvent.setup()
    render(<GenerationForm onImageGenerated={mockOnImageGenerated} />)
    
    const ocrSelect = screen.getByDisplayValue('Select OCR data...')
    await user.selectOptions(ocrSelect, 'ocr-1')
    
    const customPrompt = screen.getByLabelText('Custom Prompt')
    expect(customPrompt).toHaveValue('Mountain vista from vacation photos')
  })

  it('shows loading state during generation', async () => {
    const user = userEvent.setup()
    ;(fetch as any).mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)))
    
    render(<GenerationForm onImageGenerated={mockOnImageGenerated} />)
    
    const customPrompt = screen.getByLabelText('Custom Prompt')
    await user.type(customPrompt, 'Test prompt')
    
    const submitButton = screen.getByRole('button', { name: /generate image/i })
    await user.click(submitButton)
    
    expect(screen.getByText('Generating...')).toBeInTheDocument()
    expect(submitButton).toBeDisabled()
  })
})