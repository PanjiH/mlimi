import { Cpu, Thermometer, Droplets, CloudRain, Activity, Info, Zap, RefreshCcw, LineChart as LineChartIcon, Settings } from 'lucide-react'
import { motion } from 'framer-motion'
import { useSensorData } from '../hooks/useWeatherData'
import { useFarms } from '../hooks/useFarms'
import { useState } from 'react'

export default function SensorMonitoringPage({ session }) {
  const { farms } = useFarms(session?.user?.id)
  const [selectedFarm, setSelectedFarm] = useState(farms[0]?.id || '')
  const { sensors, loading } = useSensorData(selectedFarm)

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight flex items-center">
            IoT Monitoring <div className="ml-4 w-3 h-3 bg-green-500 rounded-full animate-ping" />
          </h2>
          <p className="text-slate-500 font-medium">Real-time data from your field-deployed sensors.</p>
        </div>
        <div className="flex items-center space-x-3">
           <div className="hidden md:block text-right">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Last Sync</div>
              <div className="text-sm font-bold text-slate-700">2 minutes ago</div>
           </div>
           <button className="btn-secondary h-12 w-12 p-0"><RefreshCcw size={20} /></button>
        </div>
      </div>

      {/* Farm Selector */}
      <div className="flex space-x-2 overflow-x-auto pb-2 no-scrollbar">
         {farms.map(f => (
            <button 
              key={f.id}
              onClick={() => setSelectedFarm(f.id)}
              className={`px-6 py-3 rounded-2xl font-bold whitespace-nowrap transition-all ${
                selectedFarm === f.id ? 'bg-slate-900 text-white shadow-xl' : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
              }`}
            >
               {f.farm_name}
            </button>
         ))}
      </div>

      {/* Sensor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Soil moisture', value: '24%', unit: '%', icon: Droplets, color: 'text-blue-600', bg: 'bg-blue-50', health: 'Healthy' },
          { label: 'Ambient Temp', value: '27.4', unit: '°C', icon: Thermometer, color: 'text-orange-600', bg: 'bg-orange-50', health: 'Normal' },
          { label: 'Leaf Wetness', value: '12%', unit: '%', icon: Zap, color: 'text-primary-600', bg: 'bg-primary-50', health: 'Low Risk' },
          { label: 'Rain Gauge', value: '4.2', unit: 'mm', icon: CloudRain, color: 'text-indigo-600', bg: 'bg-indigo-50', health: 'Active' },
        ].map((s, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group"
          >
             <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl ${s.bg} ${s.color}`}>
                   <s.icon size={28} />
                </div>
                <div className="flex flex-col items-end">
                   <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Signal State</div>
                   <div className="flex space-x-0.5 mt-1">
                      {[...Array(4)].map((_, j) => <div key={j} className={`w-1 h-3 rounded-full ${j < 3 ? 'bg-primary-500' : 'bg-slate-100'}`} />)}
                   </div>
                </div>
             </div>
             
             <div className="flex items-baseline space-x-1 mb-2">
                <div className="text-4xl font-black text-slate-800">{s.value}</div>
                <div className="text-lg font-bold text-slate-400">{s.unit}</div>
             </div>
             <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-6">{s.label}</h4>
             
             <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                <div className="flex items-center space-x-2">
                   <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                   <span className="text-[10px] font-black text-slate-400 uppercase">{s.health}</span>
                </div>
                <button className="text-primary-600 group-hover:translate-x-1 transition-transform tracking-widest text-[10px] font-black uppercase italic underline decoration-2 underline-offset-4">
                   HISTORY
                </button>
             </div>
          </motion.div>
        ))}
      </div>

      {/* Real-time Graph Card */}
      <div className="bg-slate-900 rounded-[3rem] p-10 md:p-14 text-white relative overflow-hidden shadow-2xl">
         <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
               <div className="inline-flex items-center space-x-2 bg-primary-500 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                  Live Telemetry
               </div>
               <h3 className="text-4xl font-black mb-4">Pulse Monitoring</h3>
               <p className="text-slate-400 font-medium text-lg mb-10 max-w-sm">
                  Continuous data streaming from your Node-A1 sensor. Analyzing trends to predict crop stress before it happens.
               </p>
               <div className="flex space-x-8">
                  <div>
                    <div className="text-4xl font-black text-primary-400">98.2%</div>
                    <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mt-1">Connectivity</div>
                  </div>
                  <div className="border-l border-white/10 pl-8">
                    <div className="text-4xl font-black text-blue-400">14ms</div>
                    <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mt-1">Latency</div>
                  </div>
               </div>
            </div>

            <div className="h-64 relative">
               {/* Visual pulse line */}
               <svg className="w-full h-full" viewBox="0 0 400 100">
                  <path 
                    d="M0 50 L 50 50 L 60 20 L 70 80 L 80 50 L 130 50 L 140 10 L 150 90 L 160 50 L 210 50 L 220 30 L 230 70 L 240 50 L 400 50" 
                    fill="none" 
                    stroke="#22c55e" 
                    strokeWidth="3" 
                    className="stroke-dash-pulse"
                  />
                  <style>
                    {`.stroke-dash-pulse { stroke-dasharray: 1000; stroke-dashoffset: 1000; animation: dash 5s linear infinite; } @keyframes dash { to { stroke-dashoffset: 0; } }`}
                  </style>
               </svg>
            </div>
         </div>
      </div>
    </div>
  )
}
