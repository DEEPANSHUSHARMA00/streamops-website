import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';

export function ContactCTA() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // const form = e.target as HTMLFormElement;
    
    // To enable real email delivery, uncomment this and replace YOUR_FORM_ID with a Formspree ID
    /*
    const data = new FormData(form);
    try {
      await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });
      setSubmitted(true);
    } catch (error) {
      console.error(error);
    }
    */
    
    // Currently simulates a successful submission
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-background relative border-t border-border/30 overflow-hidden">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-textBase mb-6 leading-tight">
              Find Out Where Your Streaming Infrastructure Is Leaking Cost or Reliability
            </h2>
            <p className="text-lg text-textMuted mb-8 leading-relaxed">
              If Kafka, Flink, CDC, or Confluent spend has become difficult to explain, or if real-time pipelines are becoming harder to operate, start with a diagnostic call or request our Free 7-Day Audit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="pointer-events-none w-full sm:w-auto">Book Diagnostic Call</Button>
              <Button variant="secondary" size="lg" className="pointer-events-none w-full sm:w-auto">Request Free 7-Day Audit</Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel border-white/10 rounded-xl p-8 shadow-2xl relative"
          >
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 className="text-2xl font-bold text-textBase mb-2">Request Received</h3>
                <p className="text-textMuted">We'll be in touch shortly to schedule your diagnostic call.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-textBase mb-1">Name</label>
                    <input required type="text" className="w-full bg-background/50 border border-border rounded-lg px-4 py-2 text-textBase focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent backdrop-blur-sm transition-shadow hover:border-primary/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-textBase mb-1">Work Email</label>
                    <input required type="email" className="w-full bg-background/50 border border-border rounded-lg px-4 py-2 text-textBase focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent backdrop-blur-sm transition-shadow hover:border-primary/50" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-textBase mb-1">Company</label>
                    <input required type="text" className="w-full bg-background/50 border border-border rounded-lg px-4 py-2 text-textBase focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent backdrop-blur-sm transition-shadow hover:border-primary/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-textBase mb-1">Role</label>
                    <input required type="text" className="w-full bg-background/50 border border-border rounded-lg px-4 py-2 text-textBase focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent backdrop-blur-sm transition-shadow hover:border-primary/50" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-textBase mb-1">Current Stack</label>
                  <select required className="w-full bg-background/50 border border-border rounded-lg px-4 py-2 text-textBase focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none backdrop-blur-sm transition-shadow hover:border-primary/50">
                    <option value="">Select stack...</option>
                    <option value="Kafka">Kafka</option>
                    <option value="Flink">Flink</option>
                    <option value="Debezium">Debezium</option>
                    <option value="Confluent Cloud">Confluent Cloud</option>
                    <option value="MSK">MSK</option>
                    <option value="Kafka Connect">Kafka Connect</option>
                    <option value="Oracle">Oracle</option>
                    <option value="PostgreSQL">PostgreSQL</option>
                    <option value="OpenSearch">OpenSearch</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-textBase mb-1">Main Issue</label>
                  <select required className="w-full bg-background/50 border border-border rounded-lg px-4 py-2 text-textBase focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none backdrop-blur-sm transition-shadow hover:border-primary/50">
                    <option value="">Select issue...</option>
                    <option value="Cost optimization">Cost optimization</option>
                    <option value="Reliability incidents">Reliability incidents</option>
                    <option value="CDC migration">CDC migration</option>
                    <option value="Flink production issues">Flink production issues</option>
                    <option value="Confluent cost">Confluent cost</option>
                    <option value="Architecture review">Architecture review</option>
                    <option value="Banking modernization">Banking modernization</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
                <div className="pt-2">
                  <Button type="submit" className="w-full">Submit Request</Button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
