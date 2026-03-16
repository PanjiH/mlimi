import { MapPin, Bug, CloudRain, Maximize2, Layers, Filter, Navigation } from 'lucide-react'
import { motion } from 'framer-motion'
import AppMap from '../components/Maps/AppMap'
import { useFarms } from '../hooks/useFarms'
import { usePestReports } from '../hooks/usePestReports'
import { useWeatherData } from '../hooks/useWeatherData'
import { useProfile } from '../hooks/useProfile'

export default function MapDashboard({ session }) {
  const { profile } = useProfile(session?.user?.id)
  const { farms } = useFarms(session?.user?.id)
  const { reports: pestReports } = usePestReports(session?.user?.id)
  const { weather } = useWeatherData(profile?.district)

  return (
    <div className="h-[calc(100vh-120px)] md:h-[calc(100vh-64px)] -m-4 md:-m-8 relative">
      <div className="absolute inset-0 z-0">
         <AppMap farms={farms} pestReports={pestReports} weatherData={weather ? [weather] : []} />
      </div>

      {/* Floating UI Overlays */}
      <div className="absolute top-6 left-6 z-10 w-full max-w-sm pointer-events-none">
        <div className="space-y-4 pointer-events-auto">
           <div className="bg-white/90 backdrop-blur-xl p-6 rounded-[2.5rem] shadow-2xl border border-white/20">
              <h2 className="text-2xl font-black text-slate-900 mb-1 leading-tight tracking-tight">Geo-Intelligence</h2>
              <p className="text-sm font-medium text-slate-500 mb-6">Spatial distribution of farm health and threats.</p>
              
              <div className="space-y-3">
                 <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl">
                    <div className="flex items-center space-x-3">
                       <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white"><MapPin size={16} /></div>
                       <span className="text-sm font-bold text-slate-700">My Farms</span>
                    </div>
                    <span className="text-xs font-black text-slate-400">{farms.length}</span>
                 </div>
                 <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl">
                    <div className="flex items-center space-x-3">
                       <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center text-white"><Bug size={16} /></div>
                       <span className="text-sm font-bold text-slate-700">Pest Hotspots</span>
                    </div>
                    <span className="text-xs font-black text-slate-400">{pestReports.length}</span>
                 </div>
                 <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl">
                    <div className="flex items-center space-x-3">
                       <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white"><CloudRain size={16} /></div>
                       <span className="text-sm font-bold text-slate-700">Rainfall Zones</span>
                    </div>
                    <span className="text-xs font-black text-slate-400">Active</span>
                 </div>
              </div>
           </div>

           <div className="flex space-x-2">
              <button className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/20 text-slate-600 hover:text-primary-600 transition-colors">
                 <Layers size={20} />
              </button>
              <button className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/20 text-slate-600 hover:text-primary-600 transition-colors">
                 <Filter size={20} />
              </button>
           </div>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 z-10 flex flex-col space-y-4">
         <button className="bg-primary-600 text-white p-5 rounded-3xl shadow-2xl hover:bg-primary-700 transition-all hover:scale-110 active:scale-95">
            <Navigation size={28} />
         </button>
         <button className="bg-white text-slate-800 p-5 rounded-3xl shadow-2xl hover:bg-slate-50 transition-all hover:scale-110 active:scale-95 border border-slate-100">
            <Maximize2 size={28} />
         </button>
      </div>

      {/* Map Legend */}
      <div className="absolute bottom-10 left-10 z-10 hidden md:block">
         <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center space-x-6">
            <div className="flex items-center space-x-2">
               <div className="w-3 h-3 bg-primary-600 rounded-full" />
               <span className="text-[10px] font-black uppercase text-slate-500">Your Plots</span>
            </div>
            <div className="flex items-center space-x-2">
               <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
               <span className="text-[10px] font-black uppercase text-slate-500">Infestations</span>
            </div>
            <div className="flex items-center space-x-2">
               <div className="w-3 h-3 bg-blue-400/50 rounded-full" />
               <span className="text-[10px] font-black uppercase text-slate-500">Rain Intensity</span>
            </div>
         </div>
      </div>
    </div>
  )
}
