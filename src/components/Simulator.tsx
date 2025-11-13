import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef } from 'react';
import { useInView } from 'motion/react';
import { 
  HardDrive, 
  Lock, 
  Shield, 
  CheckCircle2, 
  FileCheck, 
  Play,
  RotateCcw,
  Download,
  Zap,
  Cpu,
  Key
} from 'lucide-react';
import { Button } from './ui/button';

type WipeMethod = 'firmware' | 'crypto' | null;
type WipeStep = 'idle' | 'selection' | 'erasing' | 'verification' | 'complete';

export default function Simulator() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  const [currentStep, setCurrentStep] = useState<WipeStep>('idle');
  const [selectedMethod, setSelectedMethod] = useState<WipeMethod>(null);
  const [progress, setProgress] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const methods = [
    {
      id: 'firmware' as WipeMethod,
      title: 'Firmware Erase',
      description: 'Uses low-level firmware commands (ATA SECURE ERASE)',
      icon: Cpu,
      color: 'from-blue-500 to-cyan-500',
      features: ['Fastest method', 'Hardware-level security', 'Works on SSDs/HDDs'],
      duration: 3000,
    },
    {
      id: 'crypto' as WipeMethod,
      title: 'Cryptographic Erase',
      description: 'Quantum-safe encryption with ML-KEM-768',
      icon: Key,
      color: 'from-purple-500 to-pink-500',
      features: ['Quantum-proof', 'Military-grade', 'Post-quantum safe'],
      duration: 4000,
    },
  ];

  const addLog = (message: string) => {
    setLogs(prev => [...prev, message]);
  };

  const startWipe = () => {
    setCurrentStep('selection');
    setProgress(0);
    setShowCertificate(false);
    setLogs([
      '[INIT] ZeroTrace v2.1.0 initialized',
      '[SCAN] Device detected: Samsung SSD 870 EVO',
      '[READY] Select wipe method to continue...',
    ]);
  };

  const selectMethod = (method: WipeMethod) => {
    setSelectedMethod(method);
    setCurrentStep('erasing');
    setIsRunning(true);
    
    if (method === 'firmware') {
      runFirmwareSequence();
    } else {
      runCryptoSequence();
    }
  };

  const runFirmwareSequence = () => {
    setLogs([
      '[INIT] ZeroTrace v2.1.0 initialized',
      '[SCAN] Device detected: Samsung SSD 870 EVO',
      '[FIRMWARE] Initiating ATA SECURE ERASE...',
      '[FIRMWARE] Command 0xF4 sent to drive controller',
    ]);
    
    let localProgress = 0;
    const interval = setInterval(() => {
      localProgress += 1.5;
      setProgress(Math.min(localProgress, 70));
      
      if (localProgress === 20) {
        addLog('[FIRMWARE] Accessing firmware layer...');
      } else if (localProgress === 40) {
        addLog('[FIRMWARE] Erasing all sectors...');
      } else if (localProgress === 60) {
        addLog('[FIRMWARE] Clearing hidden areas...');
      }
      
      if (localProgress >= 70) {
        clearInterval(interval);
        setTimeout(() => runVerification(), 500);
      }
    }, 40);
  };

  const runCryptoSequence = () => {
    setLogs([
      '[INIT] ZeroTrace v2.1.0 initialized',
      '[SCAN] Device detected: Samsung SSD 870 EVO',
      '[CRYPTO] Applying quantum-safe encryption...',
      '[CRYPTO] Generating ML-KEM-768 key pair...',
    ]);
    
    let localProgress = 0;
    const interval = setInterval(() => {
      localProgress += 1.2;
      setProgress(Math.min(localProgress, 70));
      
      if (localProgress === 15) {
        addLog('[CRYPTO] Key generation complete');
      } else if (localProgress === 30) {
        addLog('[CRYPTO] Encrypting data with AES-256-GCM...');
      } else if (localProgress === 45) {
        addLog('[CRYPTO] Multi-pass overwrite initiated...');
      } else if (localProgress === 60) {
        addLog('[CRYPTO] Destroying encryption keys...');
      }
      
      if (localProgress >= 70) {
        clearInterval(interval);
        setTimeout(() => runVerification(), 500);
      }
    }, 50);
  };

  const runVerification = () => {
    setCurrentStep('verification');
    addLog('[VERIFY] Starting verification phase...');
    addLog('[VERIFY] Scanning for data remnants...');
    
    let localProgress = 70;
    const interval = setInterval(() => {
      localProgress += 2;
      setProgress(Math.min(localProgress, 100));
      
      if (localProgress === 85) {
        addLog('[VERIFY] No recoverable data found');
      } else if (localProgress === 95) {
        addLog('[VERIFY] All sectors verified clean');
      }
      
      if (localProgress >= 100) {
        clearInterval(interval);
        setCurrentStep('complete');
        setIsRunning(false);
        addLog('[SUCCESS] Data destruction complete ✓');
        setTimeout(() => setShowCertificate(true), 500);
      }
    }, 60);
  };

  const reset = () => {
    setCurrentStep('idle');
    setSelectedMethod(null);
    setProgress(0);
    setIsRunning(false);
    setShowCertificate(false);
    setLogs([]);
  };

  const downloadCertificate = () => {
    console.log('Certificate downloaded');
  };

  return (
    <section id="simulator" ref={ref} className="py-24 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-blue-950/10 to-slate-950" />
      
      {/* Animated Circuit Lines */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
            style={{ top: `${20 + i * 20}%`, width: '100%' }}
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 10 + i * 2, repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl mb-4">
            Experience <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Secure Wiping</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Choose your preferred method and watch how ZeroTrace securely erases your data
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-4" />
        </motion.div>

        {/* Simulator Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-slate-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-8 shadow-2xl shadow-cyan-500/10"
        >
          {/* Device Selection */}
          <div className="mb-8 p-6 bg-slate-800/50 rounded-xl border border-slate-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
                  <HardDrive className="w-8 h-8 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-xl text-cyan-400">Selected Device</h3>
                  <p className="text-slate-400">Samsung SSD 870 EVO - 512GB</p>
                  <p className="text-sm text-slate-500">Serial: S5G2NF0R123456X</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-slate-500">Status</div>
                <div className={`${
                  currentStep === 'idle' ? 'text-slate-400' :
                  currentStep === 'complete' ? 'text-green-400' :
                  'text-cyan-400'
                }`}>
                  {currentStep === 'idle' ? 'Ready' :
                   currentStep === 'selection' ? 'Awaiting Method' :
                   currentStep === 'complete' ? 'Wiped' :
                   'Processing...'}
                </div>
              </div>
            </div>
          </div>

          {/* Method Selection */}
          <AnimatePresence mode="wait">
            {currentStep === 'selection' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="mb-8"
              >
                <h3 className="text-xl text-cyan-400 mb-4 text-center">Choose Wipe Method</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {methods.map((method, index) => (
                    <motion.button
                      key={method.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      onClick={() => selectMethod(method.id)}
                      className="p-6 bg-slate-800/50 rounded-xl border-2 border-slate-700 hover:border-cyan-500 transition-all text-left group"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className={`p-3 bg-gradient-to-br ${method.color} rounded-lg w-fit mb-4 group-hover:scale-110 transition-transform`}>
                        <method.icon className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="text-xl text-cyan-400 mb-2">{method.title}</h4>
                      <p className="text-slate-400 text-sm mb-4">{method.description}</p>
                      <ul className="space-y-2">
                        {method.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-slate-500">
                            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress Bar */}
          {(currentStep === 'erasing' || currentStep === 'verification' || currentStep === 'complete') && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-8"
            >
              <div className="flex justify-between mb-2">
                <span className="text-sm text-slate-400">
                  {selectedMethod === 'firmware' ? 'Firmware Erase' : 'Cryptographic Erase'} Progress
                </span>
                <span className="text-sm text-cyan-400">{Math.round(progress)}%</span>
              </div>
              <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className={`absolute inset-y-0 left-0 bg-gradient-to-r ${
                    selectedMethod === 'firmware' 
                      ? 'from-blue-500 to-cyan-500' 
                      : 'from-purple-500 to-pink-500'
                  } rounded-full`}
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-white/50 to-transparent rounded-full"
                  style={{ width: `${progress}%` }}
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </div>
            </motion.div>
          )}

          {/* Status Visualization */}
          {(currentStep === 'erasing' || currentStep === 'verification') && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-8 p-6 bg-slate-800/50 rounded-xl border border-slate-700"
            >
              <div className="flex items-center justify-center gap-4">
                <motion.div
                  className={`p-4 bg-gradient-to-br ${
                    selectedMethod === 'firmware' 
                      ? 'from-blue-500 to-cyan-500' 
                      : 'from-purple-500 to-pink-500'
                  } rounded-full`}
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    rotate: { duration: 2, repeat: Infinity, ease: 'linear' },
                    scale: { duration: 1, repeat: Infinity }
                  }}
                >
                  {selectedMethod === 'firmware' ? (
                    <Cpu className="w-8 h-8 text-white" />
                  ) : (
                    <Key className="w-8 h-8 text-white" />
                  )}
                </motion.div>
                <div>
                  <h4 className="text-lg text-cyan-400">
                    {currentStep === 'erasing' ? 'Erasing Data' : 'Verifying'}
                  </h4>
                  <p className="text-slate-400 text-sm">
                    {selectedMethod === 'firmware' 
                      ? 'Using firmware-level commands' 
                      : 'Applying quantum-safe encryption'}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Terminal Output */}
          <div className="mb-8 p-4 bg-black/50 rounded-lg border border-slate-800 font-mono text-sm">
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-800">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-slate-500 ml-2">zerotrace.log</span>
            </div>
            <div className="space-y-1 h-32 overflow-y-auto">
              <AnimatePresence mode="popLayout">
                {logs.map((log, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`${
                      log.includes('[INIT]') || log.includes('[SCAN]') ? 'text-green-400' :
                      log.includes('[FIRMWARE]') ? 'text-blue-400' :
                      log.includes('[CRYPTO]') ? 'text-purple-400' :
                      log.includes('[VERIFY]') ? 'text-cyan-400' :
                      log.includes('[SUCCESS]') ? 'text-green-400' :
                      'text-slate-400'
                    }`}
                  >
                    {log}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex gap-4 justify-center">
            {currentStep === 'idle' ? (
              <Button
                onClick={startWipe}
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                <Play className="mr-2 w-5 h-5" />
                Start Secure Wipe
              </Button>
            ) : currentStep === 'complete' ? (
              <>
                <Button
                  onClick={reset}
                  size="lg"
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white shadow-lg hover:shadow-cyan-500/50 transition-all"
                >
                  <RotateCcw className="mr-2 w-5 h-5" />
                  Reset Simulation
                </Button>
                <Button
                  onClick={() => setShowCertificate(true)}
                  size="lg"
                  variant="outline"
                  className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10"
                >
                  <FileCheck className="mr-2 w-5 h-5" />
                  View Certificate
                </Button>
              </>
            ) : currentStep === 'selection' ? (
              <Button
                onClick={reset}
                size="lg"
                variant="outline"
                className="border-slate-700 text-slate-400 hover:bg-slate-800"
              >
                Cancel
              </Button>
            ) : (
              <div className="flex items-center gap-3 text-cyan-400">
                <Zap className="w-5 h-5 animate-pulse" />
                <span>Wiping in progress...</span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Certificate Modal */}
        <AnimatePresence>
          {showCertificate && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
              onClick={() => setShowCertificate(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-slate-900 border-2 border-cyan-500/50 rounded-2xl p-8 max-w-2xl w-full shadow-2xl shadow-cyan-500/20"
              >
                <div className="text-center mb-6">
                  <div className="inline-block p-4 bg-cyan-500/10 rounded-full mb-4">
                    <FileCheck className="w-16 h-16 text-cyan-400" />
                  </div>
                  <h3 className="text-3xl mb-2">Certificate of Destruction</h3>
                  <p className="text-slate-400">Data Sanitization Complete</p>
                </div>

                <div className="bg-slate-800/50 rounded-xl p-6 mb-6 space-y-3 border border-slate-700">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Certificate ID:</span>
                    <span className="text-cyan-400 font-mono">ZT-2025-A7F3B2E1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Device:</span>
                    <span className="text-white">Samsung SSD 870 EVO</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Serial Number:</span>
                    <span className="text-white font-mono">S5G2NF0R123456X</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Method:</span>
                    <span className="text-white">
                      {selectedMethod === 'firmware' ? 'Firmware Erase (ATA)' : 'Cryptographic (ML-KEM-768)'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Date:</span>
                    <span className="text-white">November 11, 2025</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Status:</span>
                    <span className="text-green-400 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Verified
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg mb-6">
                  <p className="text-sm text-green-300 text-center">
                    ✓ Cryptographically signed and third-party verifiable
                  </p>
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={downloadCertificate}
                    className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                  >
                    <Download className="mr-2 w-4 h-4" />
                    Download PDF
                  </Button>
                  <Button
                    onClick={() => setShowCertificate(false)}
                    variant="outline"
                    className="flex-1 border-slate-700 hover:bg-slate-800"
                  >
                    Close
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
