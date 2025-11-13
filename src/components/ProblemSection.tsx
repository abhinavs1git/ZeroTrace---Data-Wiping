import { motion } from 'motion/react';
import { AlertTriangle, Trash2, ShieldAlert, Users, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export default function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const problems = [
    {
      icon: Trash2,
      stat: '1.75M tonnes',
      description: 'E-waste generated annually in India',
      color: 'from-red-500 to-orange-500',
    },
    {
      icon: AlertTriangle,
      stat: '₹50,000+ crore',
      description: 'Worth of unused devices sitting in homes',
      color: 'from-orange-500 to-yellow-500',
    },
    {
      icon: ShieldAlert,
      stat: '85%',
      description: 'People fear data recovery after disposal',
      color: 'from-yellow-500 to-red-500',
    },
    {
      icon: Users,
      stat: '0%',
      description: 'Proof of complete data destruction',
      color: 'from-purple-500 to-red-500',
    },
  ];

  const solutions = [
    'Cross-Platform USB Utility (Windows/Android/Linux)',
    'Compatible with legacy systems',
    'Bypasses OS-level restrictions',
    'Block-Level Cryptographic Erase',
    'Post-quantum low-level abstraction',
    'Hidden sectors wiped out',
    'Quantum-Proof Cryptographic Erase',
    'Digital certificates (PDF/JSON)',
    'Cryptographically signed',
    'Third-party-verifiable',
  ];

  const whyPeopleDoNotRecycle = [
    { icon: XCircle, text: 'Fear of personal data recovery', color: 'text-red-400' },
    { icon: XCircle, text: 'Unreliable deletion methods', color: 'text-red-400' },
    { icon: XCircle, text: 'No proof of complete data destruction', color: 'text-red-400' },
    { icon: XCircle, text: 'Lack of trust in recycling vendors', color: 'text-red-400' },
  ];

  const zeroTraceFeatures = [
    { icon: CheckCircle2, text: 'NIST SP 800-88 Compliant', color: 'text-cyan-400' },
    { icon: CheckCircle2, text: 'Quantum-proof encryption', color: 'text-cyan-400' },
    { icon: CheckCircle2, text: 'Cryptographic certificates', color: 'text-cyan-400' },
    { icon: CheckCircle2, text: 'Third-party verifiable', color: 'text-cyan-400' },
  ];

  return (
    <section ref={ref} className="py-24 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl mb-4">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Problem</span> & Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Solution</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto" />
        </motion.div>

        {/* Problem & Solution Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Problem Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-block px-6 py-2 bg-red-500/10 border border-red-500/30 rounded-full mb-6">
              <h3 className="text-2xl text-red-400">PROBLEM</h3>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-lg backdrop-blur-sm">
                <h4 className="text-xl text-cyan-400 mb-4">India's E-Waste Crisis is Getting Worse</h4>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">•</span>
                    <span>Over 1.75 million tonnes of electronic waste generated annually</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">•</span>
                    <span>₹50,000+ crore worth of old laptops and smartphones sitting unused in homes and offices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">•</span>
                    <span>People are scared to dispose off old devices due to data breach fears</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-lg backdrop-blur-sm">
                <h4 className="text-xl text-cyan-400 mb-4">Why People Don't Recycle Their Devices</h4>
                <ul className="space-y-3">
                  {whyPeopleDoNotRecycle.map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                      className="flex items-start gap-2 text-slate-300"
                    >
                      <item.icon className={`w-5 h-5 ${item.color} mt-0.5`} />
                      <span>{item.text}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-2 gap-4">
              {problems.map((problem, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg backdrop-blur-sm hover:border-cyan-500/50 transition-all group"
                >
                  <problem.icon className={`w-8 h-8 mb-2`} style={{ stroke: `url(#gradient-${index})` }} />
                  <svg width="0" height="0">
                    <defs>
                      <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={index === 0 ? '#ef4444' : index === 1 ? '#f97316' : index === 2 ? '#eab308' : '#a855f7'} />
                        <stop offset="100%" stopColor={index === 0 ? '#f97316' : index === 1 ? '#eab308' : index === 2 ? '#ef4444' : '#ef4444'} />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className={`text-2xl mb-1 text-transparent bg-clip-text bg-gradient-to-r ${problem.color}`}>
                    {problem.stat}
                  </div>
                  <p className="text-sm text-slate-400">{problem.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Solution Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-block px-6 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full mb-6">
              <h3 className="text-2xl text-cyan-400">SOLUTION</h3>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-br from-slate-900/50 to-cyan-900/10 border border-cyan-500/30 rounded-lg backdrop-blur-sm">
                <h4 className="text-xl text-cyan-400 mb-4">ZeroTrace: Secure Data Wiping</h4>
                <p className="text-slate-300 mb-4">
                  A high-performance, low-level bootable USB that securely wipes storage devices using <span className="text-cyan-400">Firmware Erase</span>, <span className="text-cyan-400">Cryptographic Erase</span>, and Data Overwrite methods, fully compliant with <span className="text-cyan-400">NIST SP 800-88</span> standards.
                </p>
                <div className="p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
                  <h5 className="text-cyan-300 mb-2">Uniqueness</h5>
                  <p className="text-slate-300">
                    <span className="text-cyan-400">Quantum-Proof Data Destruction</span> - Using Kyber and ML-KEM algorithms to ensure your data remains unrecoverable even when quantum computers become reality.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-lg backdrop-blur-sm">
                <h4 className="text-xl text-cyan-400 mb-4">Key Features</h4>
                <div className="grid gap-2">
                  {solutions.map((solution, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
                      className="flex items-start gap-2 text-slate-300 group hover:text-cyan-400 transition-colors"
                    >
                      <span className="text-cyan-400 mt-1 group-hover:scale-125 transition-transform">✓</span>
                      <span>{solution}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Flowchart - How it Works */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative rounded-2xl overflow-hidden border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 p-8 bg-slate-900/50 backdrop-blur-sm"
        >
          <h3 className="text-3xl text-center mb-12">How ZeroTrace Works</h3>
          
          {/* Flowchart */}
          <div className="relative">
            {/* Connection Lines */}
            <div className="absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent hidden lg:block" />
            
            <div className="grid lg:grid-cols-4 gap-8 relative">
              {[
                { 
                  step: '01', 
                  title: 'Boot from USB', 
                  desc: 'Start ZeroTrace from bootable USB drive',
                  icon: '🔌',
                  color: 'from-blue-500 to-cyan-500'
                },
                { 
                  step: '02', 
                  title: 'Select Device', 
                  desc: 'Automatically detect and choose target drive',
                  icon: '💾',
                  color: 'from-cyan-500 to-teal-500'
                },
                { 
                  step: '03', 
                  title: 'Choose Method', 
                  desc: 'Pick firmware or cryptographic erase',
                  icon: '⚙️',
                  color: 'from-teal-500 to-green-500'
                },
                { 
                  step: '04', 
                  title: 'Get Certificate', 
                  desc: 'Receive signed proof of destruction',
                  icon: '✓',
                  color: 'from-green-500 to-emerald-500'
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.15 }}
                  className="relative"
                >
                  {/* Arrow for desktop */}
                  {index < 3 && (
                    <div className="hidden lg:block absolute top-12 -right-4 z-10">
                      <ArrowRight className="w-8 h-8 text-cyan-400" />
                    </div>
                  )}
                  
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`p-6 bg-gradient-to-br ${item.color} rounded-xl relative overflow-hidden group cursor-pointer`}
                  >
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative z-10">
                      <div className="text-4xl mb-3 text-center">{item.icon}</div>
                      <div className="text-sm text-white/70 mb-2 text-center">Step {item.step}</div>
                      <h4 className="text-xl text-white mb-2 text-center">{item.title}</h4>
                      <p className="text-white/80 text-sm text-center">{item.desc}</p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Comparison Cards */}
          <div className="grid md:grid-cols-2 gap-6 mt-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="p-6 bg-red-500/10 border border-red-500/30 rounded-xl"
            >
              <h4 className="text-xl text-red-400 mb-4 flex items-center gap-2">
                <XCircle className="w-6 h-6" />
                Without ZeroTrace
              </h4>
              <ul className="space-y-2 text-slate-300">
                {whyPeopleDoNotRecycle.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <item.icon className={`w-4 h-4 ${item.color} mt-1`} />
                    <span className="text-sm">{item.text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="p-6 bg-cyan-500/10 border border-cyan-500/30 rounded-xl"
            >
              <h4 className="text-xl text-cyan-400 mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6" />
                With ZeroTrace
              </h4>
              <ul className="space-y-2 text-slate-300">
                {zeroTraceFeatures.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <item.icon className={`w-4 h-4 ${item.color} mt-1`} />
                    <span className="text-sm">{item.text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
