import React, { useState } from 'react'
import { GenerationForm } from './components/GenerationForm'
import { ImageGallery } from './components/ImageGallery'
import { GeneratedImage } from './types'

function App() {
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([])

  const handleImageGenerated = (image: GeneratedImage) => {
    setGeneratedImages(prev => [image, ...prev])
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Image Generation UI</h1>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <GenerationForm onImageGenerated={handleImageGenerated} />
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-4">Generated Images</h2>
            <ImageGallery images={generatedImages} />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App