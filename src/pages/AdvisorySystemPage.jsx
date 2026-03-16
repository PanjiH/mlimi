import { useState } from 'react'
import { Search, Filter, Info, ChevronRight, Sprout, AlertTriangle, ArrowUpRight, Share2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAdvisories } from '../hooks/useAdvisories'
import { useProfile } from '../hooks/useProfile'

export default function AdvisorySystemPage({ session }) {
  const { profile } = useProfile(session?.user?.id)
  const [cropFilter, setCropFilter] = useState('')
  const { advisories, loading } = useAdvisories(profile?.district, cropFilter)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredAdvisories = advisories.filter(a => 
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.message.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Smart Advisories</h2>
          <p className="text-slate-500 font-medium">Personalized AI-powered farming recommendations.</p>
        </div>
        <div className="flex space-x-2">
           <button className="btn-secondary h-12 px-4"><Share2 size={20} /></button>
        </div>
      </div>

      {/* Hero: Urgent Action */}
      <div className="group relative overflow-hidden bg-primary-600 rounded-[3rem] p-1 shadow-xl hover:shadow-primary-600/30 transition-all duration-500">
         <div className="bg-white rounded-[2.8rem] p-8 md:p-12 flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/4">
               <div className="aspect-square bg-primary-50 rounded-[2.5rem] flex items-center justify-center text-primary-600 group-hover:scale-105 transition-transform duration-500">
                  <Sprout size={80} />
               </div>
            </div>
            <div className="flex-1 space-y-4">
               <div className="inline-flex items-center space-x-2 bg-red-100 text-red-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Urgent Advice
               </div>
               <h3 className="text-3xl font-black text-slate-900">Recommended Planting Window</h3>
               <p className="text-lg text-slate-500 font-medium leading-relaxed max-w-xl">
                  Based on soil moisture levels and the 7-day rainfall forecast, we recommend planting **Maize** between **March 18th and 22nd** for optimal germination.
               </p>
               <div className="flex space-x-4 pt-2">
                  <button className="btn-primary py-4 px-8 shadow-primary-600/20">Acknowledge</button>
                  <button className="btn-secondary border-none bg-slate-100 text-slate-600">Remind Me Later</button>
               </div>
            </div>
         </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 sticky top-20 z-20">
         <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search advisories..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-primary-50 focus:border-primary-600 outline-none transition-all font-medium text-slate-700 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
         </div>
         <select 
          className="btn-secondary h-14 min-w-[180px] bg-white text-slate-700 font-bold appearance-none px-6 outline-none focus:ring-4 focus:ring-primary-50"
          value={cropFilter}
          onChange={(e) => setCropFilter(e.target.value)}
         >
            <option value="">All Crops</option>
            <option value="Maize">Maize</option>
            <option value="Tobacco">Tobacco</option>
            <option value="Soybeans">Soybeans</option>
         </select>
      </div>

      {/* Advisory Feed */}
      <div className="grid grid-cols-1 gap-6">
         {loading ? (
           <div className="py-20 text-center animate-pulse flex flex-col items-center">
              <div className="w-12 h-12 bg-slate-200 rounded-full mb-4" />
              <div className="h-4 w-48 bg-slate-200 rounded" />
           </div>
         ) : filteredAdvisories.length === 0 ? (
           <div className="bg-white p-20 text-center rounded-[3rem] border-2 border-dashed border-slate-200">
              <Info size={48} className="mx-auto text-slate-300 mb-6" />
              <h3 className="text-xl font-bold text-slate-800">No specific advisories found</h3>
              <p className="text-slate-500">Check back later for updated farming advice.</p>
           </div>
         ) : (
           filteredAdvisories.map((adv) => (
             <motion.div 
               key={adv.id}
               initial={{ opacity: 0, scale: 0.98 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className={`relative overflow-hidden group bg-white p-8 rounded-[2.5rem] border-l-8 border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col md:flex-row items-center gap-8 ${
                 adv.risk_level === 'high' ? 'border-red-500' : 
                 adv.risk_level === 'medium' ? 'border-yellow-500' : 'border-primary-500'
               }`}
             >
                <div className={`p-5 rounded-3xl shrink-0 ${
                  adv.risk_level === 'high' ? 'bg-red-50 text-red-600' : 
                  adv.risk_level === 'medium' ? 'bg-yellow-50 text-yellow-600' : 'bg-primary-50 text-primary-600'
                }`}>
                   {adv.crop_type === 'Maize' ? <Sprout size={32} /> : 
                    adv.risk_level === 'high' ? <AlertTriangle size={32} /> : <Info size={32} />}
                </div>

                <div className="flex-1 space-y-2">
                   <div className="flex items-center space-x-3 text-xs font-black uppercase tracking-widest text-slate-400 mb-1">
                      <span>{adv.crop_type || 'General'}</span>
                      <span className="w-1 h-1 bg-slate-300 rounded-full" />
                      <span>{new Date(adv.created_at).toLocaleDateString()}</span>
                   </div>
                   <h4 className="text-2xl font-black text-slate-800">{adv.title}</h4>
                   <p className="text-slate-500 font-medium leading-relaxed">{adv.message}</p>
                </div>

                <button className="btn-secondary h-14 w-14 p-0 shrink-0">
                   <ArrowUpRight size={24} />
                </button>
             </motion.div>
           ))
         )}
      </div>
    </div>
  )
}
