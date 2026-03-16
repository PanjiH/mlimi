import { useState } from 'react'
import { Save, User, MapPin, Phone, Hash } from 'lucide-react'

export default function ProfileForm({ profile, onSave, onCancel }) {
  const [formData, setFormData] = useState(profile || {
    name: '',
    district: '',
    epa: '',
    village: '',
    farm_size: '',
    latitude: '',
    longitude: ''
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
      <div className="flex items-center space-x-2 mb-6 text-green-700">
        <User size={24} />
        <h2 className="text-xl font-bold">Farmer Profile</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-green-500"
              value={formData.name || ''}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
            <input
              type="text"
              className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-green-500"
              value={formData.district || ''}
              onChange={(e) => setFormData({ ...formData, district: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">EPA</label>
            <input
              type="text"
              className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-green-500"
              value={formData.epa || ''}
              onChange={(e) => setFormData({ ...formData, epa: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Village</label>
            <input
              type="text"
              className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-green-500"
              value={formData.village || ''}
              onChange={(e) => setFormData({ ...formData, village: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Farm Size (Hectares)</label>
            <input
              type="number"
              step="0.1"
              className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-green-500"
              value={formData.farm_size || ''}
              onChange={(e) => setFormData({ ...formData, farm_size: e.target.value })}
            />
          </div>
        </div>

        <div className="pt-4 flex space-x-3">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
          >
            <Save size={20} />
            <span>{loading ? 'Saving...' : 'Save Profile'}</span>
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-3 border border-gray-300 rounded-xl font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
