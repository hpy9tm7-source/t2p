import React, { useState } from 'react'
import { Download, Share2, Eye, Calendar, Settings } from 'lucide-react'
import { GeneratedImage } from '../types'

interface ImageGalleryProps {
  images: GeneratedImage[]
}

export function ImageGallery({ images }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null)

  const handleDownload = async (image: GeneratedImage) => {
    try {
      const response = await fetch(image.url)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `generated-image-${image.id}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Download failed:', error)
    }
  }

  const handleShare = async (image: GeneratedImage) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Generated Image',
          text: `Prompt: ${image.prompt}`,
          url: image.url,
        })
      } catch (error) {
        console.error('Share failed:', error)
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(image.url)
        alert('Image URL copied to clipboard!')
      } catch (error) {
        console.error('Copy to clipboard failed:', error)
      }
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  if (images.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <Eye className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No images generated yet</p>
        <p className="text-sm">Use the form to generate your first image</p>
      </div>
    )
  }

  return (
    <>
      <div className="gallery">
        {images.map((image) => (
          <div key={image.id} className="gallery-item">
            <div className="relative group">
              <img
                src={image.url}
                alt={image.prompt}
                className="w-full h-48 object-cover cursor-pointer"
                onClick={() => setSelectedImage(image)}
              />
              <div className="overlay">
                <button
                  onClick={() => setSelectedImage(image)}
                  className="btn btn-primary mr-2"
                  title="View details"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDownload(image)}
                  className="btn btn-secondary mr-2"
                  title="Download"
                >
                  <Download className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleShare(image)}
                  className="btn btn-secondary"
                  title="Share"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="gallery-item-content">
              <p className="text-sm text-gray-600 mb-2 line-clamp-2">{image.prompt}</p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  {formatDate(image.createdAt)}
                </div>
                {image.ocrDataId && (
                  <div className="flex items-center text-blue-600">
                    <Settings className="w-3 h-3 mr-1" />
                    OCR
                  </div>
                )}
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                  {image.params.model}
                </span>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                  {image.params.size}
                </span>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                  {image.params.style}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Image Detail Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="bg-white rounded-lg max-w-4xl max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Image Details</h3>
              <button
                onClick={() => setSelectedImage(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ×
              </button>
            </div>
            
            <div className="p-4">
              <img
                src={selectedImage.url}
                alt={selectedImage.prompt}
                className="w-full max-h-96 object-contain mb-4"
              />
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Prompt</h4>
                  <p className="text-gray-700">{selectedImage.prompt}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Generation Parameters</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div><strong>Model:</strong> {selectedImage.params.model}</div>
                    <div><strong>Size:</strong> {selectedImage.params.size}</div>
                    <div><strong>Style:</strong> {selectedImage.params.style}</div>
                    <div><strong>Quality:</strong> {selectedImage.params.quality || 'standard'}</div>
                    <div><strong>Steps:</strong> {selectedImage.params.steps || 20}</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Metadata</h4>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div><strong>Created:</strong> {formatDate(selectedImage.createdAt)}</div>
                    <div><strong>ID:</strong> {selectedImage.id}</div>
                    {selectedImage.ocrDataId && (
                      <div><strong>OCR Data ID:</strong> {selectedImage.ocrDataId}</div>
                    )}
                  </div>
                </div>
                
                <div className="flex gap-2 pt-4">
                  <button
                    onClick={() => handleDownload(selectedImage)}
                    className="btn btn-primary flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                  <button
                    onClick={() => handleShare(selectedImage)}
                    className="btn btn-secondary flex items-center gap-2"
                  >
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}