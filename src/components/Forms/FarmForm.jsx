import { useState } from 'react'
import { Save, MapPin, X } from 'lucide-react'

export default function FarmForm({ farm, onSave, onCancel }) {
  const [formData, setFormData] = useState(farm || {
    farm_name: '',
    crop_type: '',
    area_hectares: '',
    latitude: '',
    longitude: '',
    soil_type: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await onSave(formData)
    setLoading(false)
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-green-800">{farm ? 'Edit Farm' : 'Add New Farm'}</h2>
        {onCancel && (
          <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Farm Name</label>
          <input
            type="text"
            className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-green-500"
            value={formData.farm_name}
            onChange={(e) => setFormData({ ...formData, farm_name: e.target.value })}
            required
            placeholder="e.g., North Field"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Crop Type</label>
            <select
              className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-green-500 bg-white"
              value={formData.crop_type}
              onChange={(e) => setFormData({ ...formData, crop_type: e.target.value })}
              required
            >
              <option value="">Select Crop</option>
              <option value="Maize">Maize</option>
              <option value="Tobacco">Tobacco</option>
              <option value="Soybeans">Soybeans</option>
              <option value="Groundnuts">Groundnuts</option>
              <option value="Cassava">Cassava</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Size (Ha)</label>
            <input
              type="number"
              step="0.1"
              className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-green-500"
              value={formData.area_hectares}
              onChange={(e) => setFormData({ ...formData, area_hectares: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Latitude</label>
            <input
              type="number"
              step="0.000001"
              className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-green-500"
              value={formData.latitude}
              onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
              placeholder="-13.25..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Longitude</label>
            <input
              type="number"
              step="0.000001"
              className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-green-500"
              value={formData.longitude}
              onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
              placeholder="34.30..."
            />
          </div>
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-700 mb-1">Soil Type</label>
           <input
            type="text"
            className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-green-500"
            value={formData.soil_type}
            onChange={(e) => setFormData({ ...formData, soil_type: e.target.value })}
            placeholder="e.g., Sandy Loam"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition-colors flex items-center justify-center space-x-2 shadow-md mt-4"
        >
          <Save size={20} />
          <span>{loading ? 'Saving...' : 'Save Farm Details'}</span>
        </button>
      </form>
    </div>
  )
}
