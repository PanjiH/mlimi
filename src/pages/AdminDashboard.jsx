import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { 
  Users, 
  Sprout, 
  AlertTriangle, 
  Plus, 
  BarChart3,
  Search,
  ChevronRight,
  Filter,
  Download,
  CheckCircle,
  Clock,
  ExternalLink
} from 'lucide-react'
import { motion } from 'framer-motion'

export default function AdminDashboard() {
  const [farmers, setFarmers] = useState([])
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    setLoading(true)
    const { data: farmersData } = await supabase.from('farmers').select('*')
    const { data: reportsData } = await supabase.from('pest_reports').select('*, farmers(name)').order('created_at', { ascending: false })
    
    setFarmers(farmersData || [])
    setReports(reportsData || [])
    setLoading(false)
  }

  const stats = [
    { label: 'Total Farmers', value: farmers.length, icon: Users, color: 'bg-blue-50 text-blue-600' },
    { label: 'Reported Pests', value: reports.length, icon: AlertTriangle, color: 'bg-red-50 text-red-600' },
    { label: 'Farm Land (Ha)', value: farmers.reduce((acc, f) => acc + (f.farm_size || 0), 0).toFixed(1), icon: Sprout, color: 'bg-primary-50 text-primary-600' },
    { label: 'Active Alerts', value: '4', icon: BarChart3, color: 'bg-amber-50 text-amber-600' },
  ]

  return (
    <div className="space-y-10 pb-20 max-w-7xl mx-auto">
      {/* Admin Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">System Oversight</h2>
          <p className="text-slate-500 font-medium">Monitoring Malawian smallholder agricultural health.</p>
        </div>
        <div className="flex space-x-3">
           <button className="btn-secondary h-14 px-6 border-slate-200 text-slate-600">
              <Download className="mr-2" size={20} /> Export CSV
           </button>
           <button className="btn-primary h-14 px-8 bg-slate-900 shadow-slate-900/10">
              <Plus className="mr-2" /> Global Advisory
           </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
             <div className={`w-14 h-14 rounded-2xl ${s.color} flex items-center justify-center mb-6`}>
                <s.icon size={28} />
             </div>
             <div className="text-4xl font-black text-slate-800 mb-1">{s.value}</div>
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Recent Activity Table */}
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black text-slate-800">Critical Alerts</h3>
              <div className="flex bg-slate-100 p-1 rounded-xl">
                 <button className="bg-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">Pests</button>
                 <button className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-500">Weather</button>
              </div>
           </div>

           <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-slate-50/50 border-b border-slate-100">
                       <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          <th className="px-8 py-5">Reporter</th>
                          <th className="px-8 py-5">Issue Type</th>
                          <th className="px-8 py-5">Priority</th>
                          <th className="px-8 py-5">Status</th>
                          <th className="px-8 py-5"></th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                       {reports.slice(0, 5).map((r) => (
                          <tr key={r.id} className="group hover:bg-slate-50/50 transition-colors">
                             <td className="px-8 py-6">
                                <div className="font-bold text-slate-800">{r.farmers?.name || 'Anonymous Farmer'}</div>
                                <div className="text-xs text-slate-400 font-medium">Reported {new Date(r.created_at).toLocaleDateString()}</div>
                             </td>
                             <td className="px-8 py-6">
                                <div className="inline-flex items-center px-3 py-1 bg-red-50 text-red-600 rounded-lg text-xs font-bold">
                                   {r.pest_type}
                                </div>
                             </td>
                             <td className="px-8 py-6">
                                <div className="flex items-center space-x-1">
                                   {[...Array(3)].map((_, i) => <div key={i} className={`w-3 h-1 rounded-full ${i < 2 ? 'bg-amber-400' : 'bg-slate-100'}`} />)}
                                </div>
                             </td>
                             <td className="px-8 py-6">
                                <span className="flex items-center text-xs font-black text-slate-400 uppercase tracking-widest italic">
                                   <Clock size={12} className="mr-1.5" /> Pending
                                </span>
                             </td>
                             <td className="px-8 py-6 text-right">
                                <button className="p-3 rounded-xl hover:bg-white hover:shadow-md transition-all text-slate-400 hover:text-primary-600">
                                   <ChevronRight size={20} />
                                </button>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
              <div className="p-6 bg-slate-50/30 border-t border-slate-50 text-center">
                 <button className="text-sm font-black text-primary-600 tracking-widest uppercase italic">Analyze Full Dataset</button>
              </div>
           </div>
        </div>

        {/* Action Panel */}
        <div className="space-y-8">
           <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl">
              <h3 className="text-2xl font-black mb-6 flex items-center">
                 <CheckCircle className="text-primary-400 mr-2" size={24} /> Verified Response
              </h3>
              <p className="text-slate-400 font-medium mb-10 leading-relaxed">
                 Extension workers can instantly broadcast verified alerts to all affected EPA districts.
              </p>
              <div className="space-y-4">
                 <button className="w-full btn-primary bg-primary-500 py-4 h-auto">Launch Advisory</button>
                 <button className="w-full btn-secondary bg-white/5 border-white/10 text-white py-4 h-auto hover:bg-white/10">Manage Field Teams</button>
              </div>
              <BarChart3 className="absolute -bottom-10 -right-10 text-white/5" size={200} />
           </div>

           <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 px-1">Active Extension Maps</h4>
              <div className="space-y-4">
                 <div className="aspect-video bg-slate-100 rounded-[2rem] relative overflow-hidden border border-slate-50">
                    <img 
                      src="https://images.unsplash.com/photo-1524613032530-449a5d94c285?q=80&w=2070&auto=format&fit=crop" 
                      className="w-full h-full object-cover opacity-80"
                      alt="Map preview"
                    />
                    <div className="absolute inset-0 bg-primary-600/10" />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <button className="btn-secondary py-2.5 px-4 h-auto rounded-xl">Expand Map <ExternalLink size={14} className="ml-2" /></button>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  )
}
