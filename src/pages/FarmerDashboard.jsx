import { useState } from 'react'
import { 
  CloudRain, 
  Thermometer, 
  Droplets, 
  Sprout, 
  AlertTriangle, 
  ChevronRight, 
  ArrowUpRight,
  Info,
  Wind,
  Calendar
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useProfile } from '../hooks/useProfile'
import { useWeatherData } from '../hooks/useWeatherData'
import { useAdvisories } from '../hooks/useAdvisories'
import ProfileForm from '../components/Forms/ProfileForm'

export default function FarmerDashboard({ session, setActiveTab }) {
  const { profile, loading: profileLoading, updateProfile } = useProfile(session?.user?.id)
  const { weather } = useWeatherData(profile?.district)
  const { advisories } = useAdvisories(profile?.district)
  const [showProfileEdit, setShowProfileEdit] = useState(false)

  if (profileLoading && !profile) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!profile && !profileLoading) {
    return (
      <div className="max-w-xl mx-auto py-12">
        <h2 className="text-3xl font-black text-slate-800 mb-6">Complete Your Profile</h2>
        <ProfileForm onSave={updateProfile} />
      </div>
    )
  }

  const weatherStats = [
    { label: 'Rainfall', value: `${weather?.rainfall || 0}mm`, icon: CloudRain, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Temp', value: `${weather?.temperature || 24}°C`, icon: Thermometer, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Humidity', value: `${weather?.humidity || 65}%`, icon: Droplets, color: 'text-cyan-600', bg: 'bg-cyan-50' },
    { label: 'Soil', value: `${weather?.soil_moisture || 18}%`, icon: Sprout, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ]

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800">Moni, {profile?.name?.split(' ')[0]}! 👋</h2>
          <p className="text-slate-500 font-medium">Here's what's happening on your farms today.</p>
        </div>
        <div className="flex items-center space-x-3 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
           <div className="p-2 bg-primary-100 text-primary-700 rounded-xl">
              <Calendar size={20} />
           </div>
           <div className="pr-4">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Today</div>
              <div className="text-sm font-bold text-slate-700">{new Date().toLocaleDateString('en-MW', { day: 'numeric', month: 'long' })}</div>
           </div>
        </div>
      </div>

      {/* Weather & Soil Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {weatherStats.map((stat, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="glass-card p-6 flex flex-col items-center text-center group"
          >
            <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} mb-4 group-hover:scale-110 transition-transform`}>
              <stat.icon size={28} />
            </div>
            <div className="text-2xl font-black text-slate-800 mb-1">{stat.value}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
          </motion.div>
        ))}
      </section>

      {/* Main Insights Column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Advisories & Pests */}
        <div className="lg:col-span-8 space-y-8">
          {/* Featured Advisory */}
          <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 p-8 md:p-12 text-white shadow-2xl">
             <div className="relative z-10">
                <div className="inline-flex items-center space-x-2 bg-primary-500 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                  Featured Advisory
                </div>
                <h3 className="text-3xl md:text-4xl font-black leading-tight mb-4 max-w-md">
                   Heavy Rain Expected in {profile?.district}
                </h3>
                <p className="text-slate-400 font-medium text-lg mb-8 max-w-sm">
                   A high rainfall event ({'>'}30mm) is forecast for tomorrow. Delay fertilizer application to prevent nutrient leaching.
                </p>
                <button 
                  onClick={() => setActiveTab('advisory')}
                  className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold hover:bg-primary-50 transition-colors flex items-center group"
                >
                  View Recommendations <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
             </div>
             
             {/* Abstract Background Element */}
             <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
                <Wind className="text-primary-400 absolute -bottom-10 -right-10" size={300} />
             </div>
          </div>

          {/* Recent Advisories Feed */}
          <div className="space-y-4">
             <div className="flex items-center justify-between px-2">
                <h3 className="text-xl font-bold text-slate-800">Latest Updates</h3>
                <button onClick={() => setActiveTab('advisory')} className="text-primary-600 font-bold text-sm flex items-center">
                   See all <ChevronRight size={16} />
                </button>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {advisories.slice(0, 2).map((adv, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-start space-x-4">
                     <div className={`p-3 rounded-2xl ${adv.risk_level === 'high' ? 'bg-red-50 text-red-600' : 'bg-primary-50 text-primary-600'}`}>
                        <Info size={24} />
                     </div>
                     <div>
                        <h4 className="font-bold text-slate-800 mb-1">{adv.title}</h4>
                        <p className="text-sm text-slate-500 font-medium line-clamp-2">{adv.message}</p>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Right: Quick Stats & Mini Map */}
        <div className="lg:col-span-4 space-y-6">
           {/* Pest Risk Meter */}
           <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
              <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center">
                 <AlertTriangle className="text-red-500 mr-2" size={20} /> Local Pest Risk
              </h3>
              
              <div className="flex flex-col items-center py-4">
                 <div className="relative w-32 h-32 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90">
                       <circle cx="64" cy="64" r="58" fill="none" stroke="#f1f5f9" strokeWidth="12" />
                       <circle cx="64" cy="64" r="58" fill="none" stroke="#ef4444" strokeWidth="12" strokeDasharray="364.4" strokeDashoffset="250" strokeLinecap="round" />
                    </svg>
                    <div className="absolute text-3xl font-black text-slate-800">42%</div>
                 </div>
                 <div className="mt-4 text-center">
                    <div className="text-sm font-bold text-slate-500">Moderate Risk</div>
                    <p className="text-xs text-slate-400 mt-1 max-w-[120px]">Fall Armyworm reported in neighboring EPA.</p>
                 </div>
              </div>
           </div>

           {/* Quick Actions */}
           <div className="space-y-3">
              <button 
                onClick={() => setActiveTab('reports')}
                className="w-full bg-red-600 hover:bg-red-700 text-white p-5 rounded-3xl font-bold flex items-center justify-center shadow-lg shadow-red-600/20 transition-all hover:scale-[1.02]"
              >
                <AlertTriangle className="mr-3" /> Report Pest Outbreak
              </button>
              <button 
                onClick={() => setActiveTab('farms')}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white p-5 rounded-3xl font-bold flex items-center justify-center shadow-lg shadow-primary-600/20 transition-all hover:scale-[1.02]"
              >
                <Sprout className="mr-3" /> Manage My Farms
              </button>
           </div>
        </div>
      </div>
    </div>
  )
}
