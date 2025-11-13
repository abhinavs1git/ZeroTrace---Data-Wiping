import { motion } from 'motion/react';
import { useState, useRef } from 'react';
import { useInView } from 'motion/react';
import { Code2, Lock, Shield, Cpu, Layers, CheckCircle, ArrowDown, Zap } from 'lucide-react';

export default function TechnologySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  const [activeTab, setActiveTab] = useState(0);

  const technologies = [
    {
      icon: Code2,
      title: 'Rust-Based Backend',
      description: 'Built for speed, safety and secure memory handling',
      color: 'from-orange-500 to-red-500',
      details: [
        'Zero-cost abstractions for maximum performance',
        'Memory-safe operations prevent data leaks',
        'Cross-platform compatibility (Windows, Linux, Android)',
        'Low-level hardware access without OS restrictions',
      ],
    },
    {
      icon: Lock,
      title: 'Quantum-Safe Encryption',
      description: 'ML-KEM-768 post-quantum cryptographic algorithms',
      color: 'from-purple-500 to-pink-500',
      details: [
        'ML-KEM (Module Lattice Key Encapsulation)',
        'AES-256-GCM for data encryption',
        'Kyber algorithm for quantum resistance',
        'Future-proof against quantum computer attacks',
      ],
    },
    {
      icon: Shield,
      title: 'NIST SP 800-88 Compliant',
      description: 'Meets federal data sanitization standards',
      color: 'from-cyan-500 to-blue-500',
      details: [
        'Clear: Simple file deletion and overwrite',
        'Purge: Advanced cryptographic erasure',
        'Destroy: Physical destruction guidance',
        'Verification and audit trail generation',
      ],
    },
    {
      icon: Cpu,
      title: 'Multi-Method Wiping',
      description: 'Firmware, cryptographic, and overwrite techniques',
      color: 'from-green-500 to-emerald-500',
      details: [
        'ATA SECURE ERASE for firmware-level wiping',
        'NVMe Format with crypto erase',
        'Multi-pass overwrite (DoD 5220.22-M)',
        'Bad sector and hidden area sanitization',
      ],
    },
    {
      icon: Layers,
      title: 'Bootable USB Utility',
      description: 'Operates independently of installed OS',
      color: 'from-yellow-500 to-orange-500',
      details: [
        'Boot directly from USB - no OS needed',
        'Works on encrypted and locked drives',
        'Supports legacy BIOS and modern UEFI',
        'Minimal 2GB storage requirement',
      ],
    },
    {
      icon: CheckCircle,
      title: 'Verification & Certificates',
      description: 'Cryptographically signed proof of destruction',
      color: 'from-blue-500 to-indigo-500',
      details: [
        'Digital certificates in PDF and JSON format',
        'SHA-256 checksums for integrity',
        'Third-party verification support',
        'Timestamped audit logs',
      ],
    },
  ];

  const processSteps = [
    { 
      step: 'Step 1', 
      title: 'Device Discovery',
      description: 'Scan and identify all storage devices',
      icon: '🔍',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      step: 'Step 2', 
      title: 'Method Selection', 
      description: 'Choose firmware or cryptographic erase',
      icon: '⚙️',
      color: 'from-cyan-500 to-teal-500'
    },
    { 
      step: 'Step 3', 
      title: 'Secure Erasure', 
      description: 'Execute quantum-safe data destruction',
      icon: '🔐',
      color: 'from-purple-500 to-pink-500'
    },
    { 
      step: 'Step 4', 
      title: 'Hidden Sectors', 
      description: 'Clear firmware and bad sectors',
      icon: '🗂️',
      color: 'from-pink-500 to-red-500'
    },
    { 
      step: 'Step 5', 
      title: 'Verification', 
      description: 'Validate complete destruction',
      icon: '✓',
      color: 'from-green-500 to-emerald-500'
    },
  ];

  const techArchitecture = [
    {
      layer: 'User Interface',
      description: 'Bootable USB with interactive CLI',
      items: ['Device selection', 'Method choice', 'Progress tracking'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      layer: 'Core Engine (Rust)',
      description: 'High-performance wipe operations',
      items: ['Firmware commands', 'Crypto operations', 'Multi-threading'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      layer: 'Hardware Interface',
      description: 'Direct device communication',
      items: ['ATA/SATA', 'NVMe', 'USB'],
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <section ref={ref} className="py-24 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
      
      {/* Animated Particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl mb-4">
            Technology <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Stack</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Built with cutting-edge technologies to ensure quantum-proof data destruction
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-4" />
        </motion.div>

        {/* Technology Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl hover:border-cyan-500/50 transition-all cursor-pointer group"
              onClick={() => setActiveTab(index)}
            >
              <div className={`p-3 bg-gradient-to-br ${tech.color} rounded-lg w-fit mb-4 group-hover:scale-110 transition-transform`}>
                <tech.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl mb-2 group-hover:text-cyan-400 transition-colors">
                {tech.title}
              </h3>
              <p className="text-slate-400 text-sm">{tech.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Active Tab Details */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="p-8 bg-gradient-to-br from-slate-900/80 to-slate-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-2xl shadow-2xl shadow-cyan-500/10 mb-16"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className={`p-4 bg-gradient-to-br ${technologies[activeTab].color} rounded-xl`}>
              {(() => {
                const IconComponent = technologies[activeTab].icon;
                return <IconComponent className="w-10 h-10 text-white" />;
              })()}
            </div>
            <div>
              <h3 className="text-3xl mb-2">{technologies[activeTab].title}</h3>
              <p className="text-slate-400">{technologies[activeTab].description}</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {technologies[activeTab].details.map((detail, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-start gap-3 p-4 bg-slate-800/50 rounded-lg"
              >
                <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-300">{detail}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technical Architecture Flowchart */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative rounded-2xl overflow-hidden border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 p-8 bg-slate-900/50 backdrop-blur-sm mb-16"
        >
          <h3 className="text-3xl text-center mb-12">Technical Architecture</h3>
          
          <div className="max-w-2xl mx-auto space-y-6">
            {techArchitecture.map((layer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                className="relative"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`p-6 bg-gradient-to-r ${layer.color} rounded-xl relative overflow-hidden group`}
                >
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <h4 className="text-2xl text-white mb-2">{layer.layer}</h4>
                    <p className="text-white/80 mb-4">{layer.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {layer.items.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-white/20 rounded-full text-white text-sm backdrop-blur-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Arrow */}
                {index < techArchitecture.length - 1 && (
                  <div className="flex justify-center my-4">
                    <motion.div
                      animate={{ y: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowDown className="w-8 h-8 text-cyan-400" />
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Process Steps */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative rounded-2xl overflow-hidden border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 p-8 bg-slate-900/50 backdrop-blur-sm"
        >
          <h3 className="text-3xl text-center mb-12">Data Destruction Process</h3>
          
          <div className="grid md:grid-cols-5 gap-6">
            {processSteps.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative"
              >
                <motion.div
                  className={`p-6 bg-gradient-to-br ${item.color} rounded-xl text-center relative overflow-hidden group cursor-pointer`}
                  whileHover={{ rotate: [0, -2, 2, 0] }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <div className="text-4xl mb-3">{item.icon}</div>
                    <div className="text-sm text-white/70 mb-2">{item.step}</div>
                    <h4 className="text-lg text-white mb-2">{item.title}</h4>
                    <p className="text-white/80 text-sm">{item.description}</p>
                  </div>
                  
                  {/* Pulse effect */}
                  <motion.div
                    className="absolute inset-0 border-2 border-white/30 rounded-xl"
                    animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  />
                </motion.div>

                {/* Connection line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 z-20">
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <Zap className="w-6 h-6 text-cyan-400" />
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
