import { render, screen } from '@testing-library/react'
import App from '../App'
import { vi } from 'vitest'

// Mock the components to test App integration
vi.mock('../components/GenerationForm', () => ({
  GenerationForm: ({ onImageGenerated }: any) => (
    <div data-testid="generation-form">
      <button onClick={() => onImageGenerated({
        id: 'test',
        url: 'test.png',
        prompt: 'test',
        params: { model: 'test', size: 'test', style: 'test' },
        createdAt: new Date().toISOString()
      })}>
        Generate Test Image
      </button>
    </div>
  )
}))

vi.mock('../components/ImageGallery', () => ({
  ImageGallery: ({ images }: any) => (
    <div data-testid="image-gallery">
      <div>Images: {images.length}</div>
    </div>
  )
}))

describe('App', () => {
  it('renders main layout', () => {
    render(<App />)
    
    expect(screen.getByText('Image Generation UI')).toBeInTheDocument()
    expect(screen.getByTestId('generation-form')).toBeInTheDocument()
    expect(screen.getByTestId('image-gallery')).toBeInTheDocument()
    expect(screen.getByText('Generated Images')).toBeInTheDocument()
  })

  it('updates gallery when image is generated', async () => {
    const { container } = render(<App />)
    
    // Initially shows 0 images
    expect(screen.getByText('Images: 0')).toBeInTheDocument()
    
    // Generate an image
    const generateButton = screen.getByText('Generate Test Image')
    generateButton.click()
    
    // Should now show 1 image
    expect(screen.getByText('Images: 1')).toBeInTheDocument()
  })
})