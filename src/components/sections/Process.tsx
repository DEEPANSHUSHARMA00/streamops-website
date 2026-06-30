import { motion } from 'framer-motion';

export function Process() {
  const steps = [
    {
      num: "01",
      title: "Detect",
      desc: "Capture architecture, cost, reliability, and CDC pain signals."
    },
    {
      num: "02",
      title: "Diagnose",
      desc: "Inspect pipelines, configs, workloads, incidents, and business impact."
    },
    {
      num: "03",
      title: "Prioritize",
      desc: "Rank issues by cost, risk, urgency, and implementation effort."
    },
    {
      num: "04",
      title: "Remediate",
      desc: "Deliver fixes, roadmap, implementation support, or recurring advisory."
    }
  ];

  return (
    <section id="process" className="py-24 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-textBase mb-6">
            Our Process
          </h2>
          <p className="text-lg text-textMuted">
            We inspect real-time systems the way leadership needs them understood: by cost, risk, urgency, and operational impact.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-[2px] bg-border overflow-hidden">
            <motion.div 
              initial={{ x: "-100%" }}
              whileInView={{ x: "0%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-full h-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="relative pt-8 md:pt-0"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: (idx * 0.2) + 0.3, type: "spring" }}
                  className="hidden md:flex absolute top-12 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary shadow-glow"
                />
                <div className="bg-background border border-border/50 rounded-xl p-6 h-full hover:border-primary/50 transition-colors shadow-sm md:mt-16 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <span className="text-4xl font-bold text-border block mb-4 group-hover:text-primary/30 transition-colors">{step.num}</span>
                  <h3 className="text-xl font-semibold text-textBase mb-3">{step.title}</h3>
                  <p className="text-sm text-textMuted">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
