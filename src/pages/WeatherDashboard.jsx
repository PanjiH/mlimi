import { CloudRain, Sun, Thermometer, Droplets, Wind, Calendar, Navigation, LineChart as LineChartIcon } from 'lucide-react'
import { motion } from 'framer-motion'
import { useWeatherData } from '../hooks/useWeatherData'
import { useProfile } from '../hooks/useProfile'

export default function WeatherDashboard({ session }) {
  const { profile } = useProfile(session?.user?.id)
  const { weather, loading } = useWeatherData(profile?.district)

  const forecast = [
    { day: 'Tue', temp: 28, condition: 'Sunny', icon: Sun, color: 'text-yellow-500' },
    { day: 'Wed', temp: 26, condition: 'Cloudy', icon: Sun, color: 'text-slate-400' },
    { day: 'Thu', temp: 24, condition: 'Showers', icon: CloudRain, color: 'text-blue-500' },
    { day: 'Fri', temp: 25, condition: 'Heavy Rain', icon: CloudRain, color: 'text-blue-700' },
    { day: 'Sat', temp: 27, condition: 'Sunny', icon: Sun, color: 'text-yellow-500' },
    { day: 'Sun', temp: 28, condition: 'Sunny', icon: Sun, color: 'text-yellow-500' },
  ]

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Weather Analytics</h2>
          <p className="text-slate-500 font-medium">Precision climate data for {profile?.district || 'your district'}.</p>
        </div>
        <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100">
          <Navigation size={18} className="text-primary-600" />
          <span className="font-bold text-slate-700">{profile?.district}, MW</span>
        </div>
      </div>

      {/* Hero Weather Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 relative overflow-hidden bg-gradient-to-br from-blue-600 to-primary-700 rounded-[3rem] p-10 md:p-16 text-white shadow-2xl">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <div className="text-lg font-bold opacity-80 mb-2">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
              <div className="flex items-center space-x-4 mb-4">
                 <div className="text-7xl md:text-8xl font-black">{weather?.temperature || 28}°</div>
                 <div className="text-primary-200">
                    <Sun size={80} />
                 </div>
              </div>
              <div className="text-2xl font-bold">Mainly Sunny</div>
              <div className="text-primary-100 font-medium opacity-80 mt-1">High 31° • Low 19°</div>
            </div>
            
            <div className="grid grid-cols-2 gap-6 bg-white/10 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/10">
               <div className="flex items-center space-x-3">
                  <Droplets className="text-primary-200" size={24} />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest opacity-60">Humidity</div>
                    <div className="text-xl font-black">{weather?.humidity || 65}%</div>
                  </div>
               </div>
               <div className="flex items-center space-x-3">
                  <Wind className="text-primary-200" size={24} />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest opacity-60">Wind</div>
                    <div className="text-xl font-black">12 km/h</div>
                  </div>
               </div>
               <div className="flex items-center space-x-3">
                  <CloudRain className="text-primary-200" size={24} />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest opacity-60">Rain</div>
                    <div className="text-xl font-black">{weather?.rainfall || 0}mm</div>
                  </div>
               </div>
               <div className="flex items-center space-x-3">
                  <Sun className="text-primary-200" size={24} />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest opacity-60">UV Index</div>
                    <div className="text-xl font-black">Medium</div>
                  </div>
               </div>
            </div>
          </div>
          
          <Sun className="absolute -top-20 -right-20 text-white opacity-5 animate-pulse" size={400} />
        </div>

        {/* 7-Day Mini Forecast */}
        <div className="bg-white rounded-[3rem] p-8 border border-slate-100 shadow-sm flex flex-col">
           <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center">
              <Calendar className="mr-2 text-primary-600" size={20} /> 7-Day Forecast
           </h3>
           <div className="flex-1 space-y-4">
              {forecast.map((f, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                   <div className="font-bold text-slate-500 w-10">{f.day}</div>
                   <div className={`flex items-center space-x-2 ${f.color}`}>
                      <f.icon size={20} />
                      <span className="text-xs font-bold hidden md:block">{f.condition}</span>
                   </div>
                   <div className="font-black text-slate-800">{f.temp}°</div>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Analytics Charts Placeholder */}
      <h3 className="text-2xl font-black text-slate-800 flex items-center px-2">
         <LineChartIcon className="mr-3 text-primary-600" /> Historical Patterns
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h4 className="font-bold text-slate-400 uppercase tracking-widest text-xs mb-8">Monthly Rainfall (mm)</h4>
            <div className="h-64 flex items-end justify-between px-4 gap-2">
               {[40, 65, 120, 180, 140, 80, 30, 20].map((v, i) => (
                 <div key={i} className="flex-1 bg-primary-100 rounded-t-xl relative group cursor-pointer hover:bg-primary-500 transition-all duration-500" style={{ height: `${v}%` }}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                       {v}mm
                    </div>
                 </div>
               ))}
            </div>
            <div className="flex justify-between mt-4 px-2 text-[10px] font-bold text-slate-400 uppercase">
               <span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span>
            </div>
         </div>

         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h4 className="font-bold text-slate-400 uppercase tracking-widest text-xs mb-8">Soil Moisture Trend (%)</h4>
            <div className="h-64 flex items-center justify-center relative overflow-hidden">
               {/* Simplified Mock Chart Line */}
               <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0 80 Q 25 20, 50 60 T 100 40" fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
                  <path d="M0 80 Q 25 20, 50 60 T 100 40 V 100 H 0 Z" fill="url(#grad)" opacity="0.1" />
                  <defs>
                     <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#22c55e', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#22c55e', stopOpacity: 0 }} />
                     </linearGradient>
                  </defs>
               </svg>
            </div>
            <div className="flex justify-between mt-4 px-2 text-[10px] font-bold text-slate-400 uppercase">
               <span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span>
            </div>
         </div>
      </div>
    </div>
  )
}
