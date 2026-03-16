import { Sprout, CloudRain, Bug, LineChart, ChevronRight, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function LandingPage({ onRegister, onLogin }) {
  const features = [
    {
      title: 'Weather Intelligence',
      desc: 'Precision local forecasts tailored to your specific field coordinates.',
      icon: CloudRain,
      color: 'blue'
    },
    {
      title: 'Pest Detection',
      desc: 'AI-assisted threat identification and community-driven outbreak tracking.',
      icon: Bug,
      color: 'red'
    },
    {
      title: 'Farm Monitoring',
      desc: 'Satellite data integrated with IoT sensors for real-time soil health visibility.',
      icon: LineChart,
      color: 'green'
    },
    {
      title: 'Climate Alerts',
      desc: 'Urgent mobile notifications for extreme weather and crop stress events.',
      icon: Sprout,
      color: 'emerald'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="bg-primary-600 p-2 rounded-xl text-white">
            <Sprout size={24} />
          </div>
          <span className="text-2xl font-black text-slate-800">Mlimi <span className="text-primary-600">Smart</span></span>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-slate-600 font-semibold hover:text-primary-600 transition-colors">Features</a>
          <a href="#about" className="text-slate-600 font-semibold hover:text-primary-600 transition-colors">Our Mission</a>
          <button onClick={onLogin} className="btn-secondary py-2.5 px-6">Login</button>
          <button onClick={onRegister} className="btn-primary py-2.5 px-6">Join Now</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center space-x-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full font-bold text-sm mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            <span>Empowering Malawian Smallholders</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-7xl font-black text-slate-900 leading-[1.1] mb-8"
          >
            Smart <span className="text-primary-600">Climate</span> Intelligence for Farmers
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg"
          >
            Satellite data, IoT sensors, and AI-powered insights to help Malawian farmers grow smarter, adapt to climate change, and increase yields.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
          >
            <button onClick={onRegister} className="btn-primary text-xl px-10 py-5 group">
              Start Free Trial <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn-secondary text-xl px-10 py-5">
              Watch Demo
            </button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-square bg-gradient-to-br from-primary-400/20 to-emerald-400/20 rounded-[4rem] overflow-hidden rotate-3 absolute inset-0 blur-3xl -z-10" />
          <img 
            src="https://images.unsplash.com/photo-1595841696662-508c9030c242?q=80&w=2070&auto=format&fit=crop" 
            alt="Malawian Farmer" 
            className="rounded-[3rem] shadow-2xl object-cover aspect-[4/5] lg:aspect-square" 
          />
          
          {/* Floating UI Elements */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 flex items-center space-x-4">
             <div className="bg-blue-100 p-3 rounded-2xl text-blue-600">
                <CloudRain size={28} />
             </div>
             <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Today's Forecast</div>
                <div className="text-xl font-black text-slate-800">12mm <span className="text-sm font-medium text-slate-500">Expected</span></div>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="bg-slate-50 py-32">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Revolutionizing Agriculture</h2>
          <p className="text-xl text-slate-600 mb-20 max-w-2xl mx-auto">Modern tools for modern farmers. We bridge the technology gap to ensure food security across Malawi.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all text-left border border-slate-100"
              >
                <div className={`w-16 h-16 rounded-2xl bg-${f.color}-50 text-${f.color}-600 flex items-center justify-center mb-8`}>
                  <f.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{f.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
