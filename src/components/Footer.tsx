import { motion } from 'motion/react';
import { useState } from 'react';
import { Github, Twitter, Linkedin, Mail, Send, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

export default function Footer() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    messageType: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', messageType: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <footer className="relative py-16 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 to-slate-900" />
      
      {/* Animated Lines */}
      <div className="absolute inset-0 opacity-5">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
            style={{ top: `${30 + i * 30}%`, width: '100%' }}
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 15 + i * 5, repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Left Side - Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-4xl mb-4">
                ZERO<span className="text-cyan-400">TRACE</span>
              </h3>
              <p className="text-slate-400 mb-6 max-w-md">
                Quantum-proof, NIST-compliant data destruction for safe IT asset recycling. 
                Secure your data. Recycle your devices with confidence.
              </p>

              {/* Social Links */}
              <div className="flex gap-4 mb-8">
                {[
                  { icon: Github, href: '#', label: 'GitHub' },
                  { icon: Twitter, href: '#', label: 'Twitter' },
                  { icon: Linkedin, href: '#', label: 'LinkedIn' },
                  { icon: Mail, href: '#', label: 'Email' },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 bg-slate-800/50 border border-slate-700 rounded-lg hover:border-cyan-500/50 hover:bg-slate-800 transition-all"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-slate-400 hover:text-cyan-400 transition-colors" />
                  </motion.a>
                ))}
              </div>

              {/* Quick Links */}
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-cyan-400 mb-4">Product</h4>
                  <ul className="space-y-2 text-slate-400">
                    <li><a href="#" className="hover:text-cyan-400 transition-colors">Features</a></li>
                    <li><a href="#" className="hover:text-cyan-400 transition-colors">Pricing</a></li>
                    <li><a href="#" className="hover:text-cyan-400 transition-colors">Documentation</a></li>
                    <li><a href="#" className="hover:text-cyan-400 transition-colors">Download</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-cyan-400 mb-4">Company</h4>
                  <ul className="space-y-2 text-slate-400">
                    <li><a href="#" className="hover:text-cyan-400 transition-colors">About</a></li>
                    <li><a href="#" className="hover:text-cyan-400 transition-colors">Blog</a></li>
                    <li><a href="#" className="hover:text-cyan-400 transition-colors">Careers</a></li>
                    <li><a href="#" className="hover:text-cyan-400 transition-colors">Contact</a></li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="p-8 bg-slate-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-2xl"
          >
            <h4 className="text-2xl mb-2">Get in Touch</h4>
            <p className="text-slate-400 mb-6">
              Have questions, suggestions, or feedback? We'd love to hear from you.
            </p>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 bg-green-500/10 border border-green-500/30 rounded-xl text-center"
              >
                <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-3" />
                <h5 className="text-xl text-green-400 mb-2">Thank you!</h5>
                <p className="text-slate-400">We'll get back to you soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    required
                    className="bg-slate-800/50 border-slate-700 focus:border-cyan-500 text-white"
                  />
                </div>

                <div>
                  <Input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    required
                    className="bg-slate-800/50 border-slate-700 focus:border-cyan-500 text-white"
                  />
                </div>

                <div>
                  <Select
                    value={formData.messageType}
                    onValueChange={(value) => handleChange('messageType', value)}
                    required
                  >
                    <SelectTrigger className="bg-slate-800/50 border-slate-700 focus:border-cyan-500 text-white">
                      <SelectValue placeholder="Select Message Type" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      <SelectItem value="question">Question</SelectItem>
                      <SelectItem value="suggestion">Suggestion</SelectItem>
                      <SelectItem value="feedback">Feedback</SelectItem>
                      <SelectItem value="bug">Bug Report</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Textarea
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    required
                    rows={4}
                    className="bg-slate-800/50 border-slate-700 focus:border-cyan-500 text-white resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white"
                >
                  <Send className="mr-2 w-4 h-4" />
                  Send Message
                </Button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © 2025 ZeroTrace. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-500">
              <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
