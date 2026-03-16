import { useState } from 'react'
import { Plus, MapPin, ChevronRight, Edit3, Trash2, Sprout, Search, Filter } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useFarms } from '../hooks/useFarms'
import FarmForm from '../components/Forms/FarmForm'

export default function MyFarmsPage({ session }) {
  const { farms, addFarm, updateFarm, deleteFarm, loading } = useFarms(session?.user?.id)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingFarm, setEditingFarm] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredFarms = farms.filter(f => 
    f.farm_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.crop_type.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-8 pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">My Farms</h2>
          <p className="text-slate-500 font-medium">Manage and monitor your agricultural plots.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary group h-14"
        >
          <Plus className="mr-2 group-hover:rotate-90 transition-transform" /> Add New Farm
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4">
         <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search by name or crop..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-primary-50 focus:border-primary-600 outline-none transition-all font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
         </div>
         <button className="btn-secondary px-6">
            <Filter className="mr-2" size={20} /> Filter
         </button>
      </div>

      {/* Farms Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center py-20">
           <div className="col-span-full animate-pulse flex flex-col items-center">
              <div className="w-12 h-12 bg-slate-200 rounded-full mb-4" />
              <div className="h-4 w-32 bg-slate-200 rounded mb-2" />
              <div className="h-3 w-48 bg-slate-200 rounded" />
           </div>
        </div>
      ) : filteredFarms.length === 0 ? (
        <div className="bg-white rounded-[3rem] p-20 text-center border-2 border-dashed border-slate-200">
           <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8">
              <Sprout size={48} className="text-slate-300" />
           </div>
           <h3 className="text-2xl font-black text-slate-800 mb-3">No farms added yet</h3>
           <p className="text-slate-500 font-medium mb-10 max-w-xs mx-auto">Add your first farm to start receiving precision climate advice.</p>
           <button onClick={() => setShowAddModal(true)} className="btn-primary inline-flex">Add Your First Farm</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFarms.map((farm) => (
            <motion.div 
              key={farm.id}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 p-2"
            >
              {/* Image / Map Preview placeholder */}
              <div className="aspect-[4/3] rounded-[2rem] bg-slate-100 relative overflow-hidden mb-4">
                 <img 
                  src={`https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=2070&auto=format&fit=crop`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  alt={farm.farm_name} 
                 />
                 <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl flex items-center space-x-2 shadow-sm">
                    <MapPin size={14} className="text-primary-600" />
                    <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">EPA: {farm.epa || 'Unknown'}</span>
                 </div>
              </div>

              <div className="px-5 pb-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-black text-slate-800">{farm.farm_name}</h3>
                    <p className="text-sm font-bold text-primary-600 uppercase tracking-widest">{farm.crop_type}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-primary-50 transition-colors">
                     <ChevronRight size={20} className="text-slate-400 group-hover:text-primary-600" />
                  </div>
                </div>

                <div className="flex items-center space-x-6 mb-8 text-slate-500 font-bold border-y border-slate-50 py-4">
                  <div className="flex items-center">
                    <span className="text-lg text-slate-800 mr-1.5">{farm.area_hectares}</span>
                    <span className="text-[10px] uppercase tracking-tighter">Hectares</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-lg text-slate-800 mr-1.5 capitalize">{farm.soil_type || 'N/A'}</span>
                    <span className="text-[10px] uppercase tracking-tighter">Soil</span>
                  </div>
                </div>

                <div className="flex space-x-3">
                   <button 
                    onClick={() => setEditingFarm(farm)}
                    className="flex-1 btn-secondary py-3 text-sm flex items-center justify-center"
                   >
                     <Edit3 size={16} className="mr-2" /> Edit
                   </button>
                   <button 
                    onClick={() => deleteFarm(farm.id)}
                    className="p-4 rounded-2xl border border-red-100 text-red-100 hover:bg-red-50 hover:text-red-500 transition-colors"
                   >
                     <Trash2 size={18} />
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal Overlays */}
      <AnimatePresence>
        {(showAddModal || editingFarm) && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm p-4 flex items-center justify-center overflow-y-auto"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-2xl"
            >
              <FarmForm 
                farm={editingFarm} 
                onSave={async (data) => {
                  if (editingFarm) await updateFarm(editingFarm.id, data)
                  else await addFarm(data)
                  setShowAddModal(false)
                  setEditingFarm(null)
                }} 
                onCancel={() => {
                  setShowAddModal(false)
                  setEditingFarm(null)
                }} 
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
