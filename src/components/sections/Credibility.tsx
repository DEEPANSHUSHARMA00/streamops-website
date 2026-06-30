import { ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export function Credibility() {
  const principles = [
    "Cost and reliability must be analyzed together.",
    "CDC correctness is as important as CDC speed.",
    "Observability must answer operational questions, not just display metrics.",
    "Architecture reviews must produce action, not theory.",
    "Every recommendation must be tied to business impact.",
    "Modernization should reduce risk, not create a larger hidden system."
  ];

  return (
    <section className="py-24 bg-surface border-t border-border/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <ShieldCheck className="h-12 w-12 text-primary mx-auto mb-6" />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-textBase mb-6"
          >
            Built for High-Stakes Streaming Environments
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-textMuted max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            StreamOps Intelligence is built for systems where real-time data matters. We do not approach Kafka, Flink, and CDC as isolated tools. We approach them as production infrastructure connected to revenue, customer experience, reporting, operations, and leadership risk.
          </motion.p>
        </div>
        
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {principles.map((principle, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + (idx * 0.1) }}
              whileHover={{ scale: 1.02, borderColor: 'rgba(56,189,248,0.3)' }}
              className="bg-background/50 border border-white/5 p-4 rounded-lg text-sm text-textBase shadow-sm transition-all cursor-default flex items-center"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3 shrink-0"></div>
              <span>{principle}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
