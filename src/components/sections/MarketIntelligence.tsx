import { Radar } from 'lucide-react';
import { motion } from 'framer-motion';

export function MarketIntelligence() {
  return (
    <section id="intelligence" className="py-24 bg-surface border-t border-border/30 overflow-hidden relative">
      <div className="absolute top-0 right-0 -mr-[20%] -mt-[10%] w-[50%] h-[50%] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <Radar className="h-6 w-6 text-accent" />
              <span className="text-accent font-semibold tracking-wider uppercase text-sm">Market & Operational Intelligence</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-textBase mb-6 leading-tight">
              Infrastructure Engineering With Market Intelligence
            </h2>
            <p className="text-lg text-textMuted mb-6 leading-relaxed">
              StreamOps Intelligence is not only an implementation firm. We continuously study where real-time data infrastructure is becoming expensive, fragile, or strategically important.
            </p>
            <p className="text-lg text-textMuted leading-relaxed">
              This matters because technical problems do not exist in isolation. A Kafka issue may be a cost issue. A CDC issue may be a business correctness issue. A Flink issue may be a reliability issue. Our intelligence process helps us identify where money, pain, timing, and technical complexity intersect.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="glass-panel p-8 rounded-2xl border border-border/50 hover:border-accent/30 transition-colors duration-500">
              <h4 className="text-sm font-semibold text-textBase uppercase tracking-wider mb-6 border-b border-border/50 pb-2">Signals We Track</h4>
              <div className="space-y-4">
                {[
                  { label: "Cloud Cost Pressure", val: "High", color: "text-danger", dot: "bg-danger" },
                  { label: "Kafka and Confluent Spend", val: "Critical", color: "text-danger", dot: "bg-danger" },
                  { label: "CDC Modernization", val: "Active", color: "text-success", dot: "bg-success" },
                  { label: "Streaming Reliability Failures", val: "Elevated", color: "text-warning", dot: "bg-warning" },
                  { label: "Banking Modernization", val: "Active", color: "text-success", dot: "bg-success" }
                ].map((signal, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + (idx * 0.1) }}
                    className="flex justify-between items-center bg-background/50 p-3 rounded border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <span className="text-sm text-textMuted">{signal.label}</span>
                    <div className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${signal.dot} animate-pulse`} />
                      <span className={`text-xs font-semibold ${signal.color}`}>{signal.val}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
