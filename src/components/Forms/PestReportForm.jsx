import { useState } from 'react'
import { Camera, Send, X, AlertCircle } from 'lucide-react'

export default function PestReportForm({ onSave, onCancel }) {
  const [formData, setFormData] = useState({
    crop: '',
    pest_type: '',
    description: '',
    location_lat: '',
    location_lng: ''
  })
  const [imageFile, setImageFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImageFile(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await onSave(formData, imageFile)
    setLoading(false)
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-red-800 flex items-center">
          <AlertCircle className="mr-2" /> Report Pest/Disease
        </h2>
        {onCancel && (
          <button onClick={onCancel} className="text-gray-400">
            <X size={24} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 relative overflow-hidden group">
          {preview ? (
            <div className="relative w-full aspect-video">
              <img src={preview} alt="Preview" className="w-full h-full object-cover rounded-lg" />
              <button 
                type="button" 
                onClick={() => { setImageFile(null); setPreview(null); }}
                className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center cursor-pointer">
              <Camera size={40} className="text-gray-400 mb-2 group-hover:text-red-500 transition-colors" />
              <span className="text-sm font-medium text-gray-500">Tap to Take Photo</span>
              <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleImageChange} />
            </label>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Crop</label>
            <input
              type="text"
              className="w-full p-3 border rounded-xl"
              value={formData.crop}
              onChange={(e) => setFormData({ ...formData, crop: e.target.value })}
              placeholder="e.g., Maize"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pest Type</label>
            <input
              type="text"
              className="w-full p-3 border rounded-xl"
              value={formData.pest_type}
              onChange={(e) => setFormData({ ...formData, pest_type: e.target.value })}
              placeholder="e.g., Fall Armyworm"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            className="w-full p-3 border rounded-xl"
            rows="3"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe what you see..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-red-600 text-white py-4 rounded-xl font-bold hover:bg-red-700 transition-colors flex items-center justify-center space-x-2 shadow-lg"
        >
          <Send size={20} />
          <span>{loading ? 'Reporting...' : 'Send Urgent Report'}</span>
        </button>
      </form>
    </div>
  )
}
