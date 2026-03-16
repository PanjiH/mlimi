import { useState } from 'react'
import { Bug, Send, Camera, X, MapPin, AlertCircle, Search, Trash2, Maximize2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePestReports } from '../hooks/usePestReports'
import PestReportForm from '../components/Forms/PestReportForm'

export default function PestReportsPage({ session }) {
  const { reports, addReport, loading } = usePestReports(session?.user?.id)
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight flex items-center">
            Pest Reports <div className="ml-4 w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-sm font-black">{reports.length}</div>
          </h2>
          <p className="text-slate-500 font-medium">Early detection saves yields. Report and track outbreaks.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary bg-red-600 hover:bg-red-700 h-14 shadow-red-600/20"
        >
          <Bug className="mr-2" /> Report Urgent Threat
        </button>
      </div>

      {/* Community Alert Banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-[2.5rem] p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 shadow-sm">
         <div className="bg-amber-100 p-4 rounded-3xl text-amber-700 animate-pulse">
            <AlertCircle size={32} />
         </div>
         <div className="flex-1">
            <h4 className="text-xl font-black text-amber-900 mb-1">Regional Outbreak: Fall Armyworm</h4>
            <p className="text-amber-800/80 font-medium">3 reports within 10km of your location in the last 48 hours. Scout your fields immediately.</p>
         </div>
         <button className="btn-secondary bg-white border-amber-200 text-amber-700 whitespace-nowrap">View Map</button>
      </div>

      {/* Reports Gallery Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-20">
           {[...Array(3)].map((_, i) => (
             <div key={i} className="bg-white rounded-[2.5rem] p-6 animate-pulse border border-slate-100">
                <div className="aspect-video bg-slate-100 rounded-3xl mb-4" />
                <div className="h-4 w-1/2 bg-slate-200 rounded mb-2" />
                <div className="h-3 w-3/4 bg-slate-100 rounded" />
             </div>
           ))}
        </div>
      ) : reports.length === 0 ? (
        <div className="bg-white p-20 text-center rounded-[3rem] border-2 border-dashed border-slate-200">
           <Bug size={48} className="mx-auto text-slate-300 mb-6" />
           <h3 className="text-xl font-bold text-slate-800">Your fields are clear</h3>
           <p className="text-slate-500 font-medium mb-8">You haven't submitted any pest reports yet.</p>
           <button onClick={() => setShowAddModal(true)} className="btn-secondary">Submit First Report</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reports.map((report) => (
            <motion.div 
              key={report.id}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100"
            >
              <div className="relative aspect-video overflow-hidden">
                 {report.image_url ? (
                   <img 
                    src={report.image_url} 
                    className="w-full h-full object-cover cursor-zoom-in" 
                    alt={report.pest_type} 
                    onClick={() => setSelectedImage(report.image_url)}
                   />
                 ) : (
                   <div className="w-full h-full bg-slate-50 flex items-center justify-center text-slate-300">
                      <Bug size={48} />
                   </div>
                 )}
                 <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg">
                    {report.crop}
                 </div>
                 {report.image_url && (
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                       <Maximize2 size={32} className="text-white" />
                    </div>
                 )}
              </div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                   <h4 className="text-2xl font-black text-slate-800">{report.pest_type}</h4>
                   <div className="p-3 bg-slate-50 rounded-2xl text-slate-400 group-hover:text-red-500 transition-colors">
                      <Trash2 size={18} />
                   </div>
                </div>
                <p className="text-slate-500 font-medium leading-relaxed line-clamp-2 h-12 mb-6">
                   {report.description}
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                   <div className="flex items-center text-slate-400 font-bold text-xs uppercase tracking-wider">
                      <MapPin size={14} className="mr-1.5" /> Lilongwe Central
                   </div>
                   <div className="text-[10px] font-bold text-slate-300 uppercase">
                      {new Date(report.created_at).toLocaleDateString()}
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Add Report Modal */}
      <AnimatePresence>
        {showAddModal && (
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
              <PestReportForm 
                onSave={async (data, file) => {
                  await addReport(data, file)
                  setShowAddModal(false)
                }} 
                onCancel={() => setShowAddModal(false)} 
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Lightbox */}
      <AnimatePresence>
         {selectedImage && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 z-[60] bg-black/95 p-4 flex items-center justify-center cursor-zoom-out"
            >
               <motion.img 
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                src={selectedImage} 
                className="max-w-full max-h-full rounded-2xl shadow-4xl border border-white/10"
               />
               <button className="absolute top-8 right-8 text-white p-4 hover:bg-white/10 rounded-full transition-colors">
                  <X size={32} />
               </button>
            </motion.div>
         )}
      </AnimatePresence>
    </div>
  )
}
