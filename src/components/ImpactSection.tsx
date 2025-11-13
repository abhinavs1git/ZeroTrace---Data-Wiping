import { motion } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { useInView } from 'motion/react';
import { TrendingUp, Shield, Zap, Award, CheckCircle2, Target, Users, Lightbulb } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

export default function ImpactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const [complianceCount, setComplianceCount] = useState(0);
  const [recoveryCount, setRecoveryCount] = useState(0);
  const [energyCount, setEnergyCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const interval = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        
        setComplianceCount(Math.floor(70 * progress));
        setRecoveryCount(Math.floor(90 * progress));
        setEnergyCount(Math.floor(33 * progress));

        if (currentStep >= steps) {
          clearInterval(timer);
        }
      }, interval);

      return () => clearInterval(timer);
    }
  }, [isInView]);

  const firmwareSupportData = [
    { name: 'Full ATA/NVMe Support', value: 60, color: '#10b981' },
    { name: 'Partial/Fallback', value: 25, color: '#f59e0b' },
    { name: 'No Firmware Support', value: 15, color: '#ef4444' },
  ];

  const deviceComparisonData = [
    { method: 'Software Tools', time: 180, color: '#f97316' },
    { method: 'Custom Scripts', time: 240, color: '#3b82f6' },
    { method: 'Enterprise RMM', time: 120, color: '#a855f7' },
    { method: 'ZeroTrace', time: 30, color: '#10b981' },
  ];

  const certificateImpactData = [
    { year: '2024', compliance: 45 },
    { year: '2025', compliance: 78 },
    { year: '2026', compliance: 88 },
    { year: '2027', compliance: 92 },
    { year: '2028', compliance: 95 },
    { year: '2029', compliance: 98 },
  ];

  const impacts = [
    {
      icon: Shield,
      value: complianceCount,
      suffix: '%',
      label: 'Increased Compliance Confidence',
      description: 'Organizations trust their data is truly gone',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Award,
      value: recoveryCount,
      suffix: '%',
      label: 'Recovery Risk Reduction',
      description: 'Near-impossible to recover wiped data',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Zap,
      value: energyCount,
      suffix: '%',
      label: 'Energy Savings',
      description: 'Compared to traditional wiping methods',
      color: 'from-yellow-500 to-orange-500',
    },
  ];

  const feasibilityCards = [
    {
      title: 'Technical Feasibility',
      icon: Target,
      color: 'from-blue-500 to-cyan-500',
      points: [
        'Rust ensures memory safety and performance',
        'ML-KEM-768 is NIST-approved post-quantum standard',
        'ATA SECURE ERASE is hardware-supported',
        'Cross-platform bootable USB is proven technology',
      ],
    },
    {
      title: 'Market Viability',
      icon: Users,
      color: 'from-purple-500 to-pink-500',
      points: [
        'Growing e-waste recycling market in India',
        'Increasing data privacy regulations',
        'Enterprise demand for certified data destruction',
        'Individual users seeking secure disposal',
      ],
    },
    {
      title: 'Challenges & Mitigation',
      icon: Lightbulb,
      color: 'from-orange-500 to-red-500',
      points: [
        'Hardware compatibility → Extensive device testing',
        'User adoption → Intuitive interface design',
        'Competition → Quantum-proof USP',
        'Certification → NIST compliance documentation',
      ],
    },
  ];

  return (
    <section ref={ref} className="py-24 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-blue-950/10 to-slate-950" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl mb-4">
            Real-World <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Impact</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            See how ZeroTrace transforms data security and recycling confidence
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-4" />
        </motion.div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {impacts.map((impact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl hover:border-cyan-500/50 transition-all group overflow-hidden"
            >
              {/* Animated Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${impact.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
              
              <div className="relative z-10">
                <div className={`p-4 bg-gradient-to-br ${impact.color} rounded-xl w-fit mb-6`}>
                  <impact.icon className="w-10 h-10 text-white" />
                </div>
                
                <div className="mb-4">
                  <motion.div 
                    className={`text-6xl mb-2 text-transparent bg-clip-text bg-gradient-to-r ${impact.color}`}
                  >
                    {impact.value}{impact.suffix}
                  </motion.div>
                  <h3 className="text-xl text-cyan-400 mb-2">{impact.label}</h3>
                  <p className="text-slate-400 text-sm">{impact.description}</p>
                </div>

                {/* Progress Bar */}
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${impact.color}`}
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${impact.value}%` } : {}}
                    transition={{ duration: 2, delay: index * 0.2 }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Device Comparison Bar Chart */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl"
          >
            <h3 className="text-xl text-cyan-400 mb-4">User/Premium When Deploying Devices</h3>
            <p className="text-slate-400 text-sm mb-6">Average time in minutes</p>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={deviceComparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="method" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
                <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #334155',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Bar dataKey="time" radius={[8, 8, 0, 0]}>
                  {deviceComparisonData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Firmware Support Pie Chart */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl"
          >
            <h3 className="text-xl text-cyan-400 mb-4">Firmware-Level Erase Support</h3>
            <p className="text-slate-400 text-sm mb-6">Example R&D survey</p>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={firmwareSupportData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {firmwareSupportData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #334155',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Certificate Impact Line Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl"
          >
            <h3 className="text-xl text-cyan-400 mb-4">Impact of Cryptographic Certificates on Compliance Confidence</h3>
            <p className="text-slate-400 text-sm mb-6">Projected compliance confidence over time</p>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={certificateImpactData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="year" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
                <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #334155',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="compliance" 
                  stroke="#06b6d4" 
                  strokeWidth={3}
                  dot={{ fill: '#06b6d4', r: 6 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Feasibility & Viability Cards */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative rounded-2xl overflow-hidden border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 p-8 bg-slate-900/50 backdrop-blur-sm mb-16"
        >
          <h3 className="text-3xl text-center mb-12">Feasibility & Viability Analysis</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {feasibilityCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className={`p-6 bg-gradient-to-br ${card.color} rounded-xl relative overflow-hidden group cursor-pointer`}
              >
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <card.icon className="w-8 h-8 text-white" />
                    <h4 className="text-xl text-white">{card.title}</h4>
                  </div>
                  <ul className="space-y-3">
                    {card.points.map((point, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.8 + index * 0.2 + idx * 0.1 }}
                        className="flex items-start gap-2 text-white/90"
                      >
                        <CheckCircle2 className="w-4 h-4 mt-1 flex-shrink-0" />
                        <span className="text-sm">{point}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { value: '100%', label: 'NIST Compliant', icon: Shield },
            { value: '2.5x', label: 'Faster Than Competitors', icon: Zap },
            { value: '99.9%', label: 'Data Irrecoverability', icon: Award },
            { value: '0', label: 'Data Breaches', icon: TrendingUp },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl text-center hover:border-cyan-500/50 transition-all group cursor-pointer"
            >
              <stat.icon className="w-8 h-8 text-cyan-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <div className="text-3xl text-cyan-400 mb-2">{stat.value}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
