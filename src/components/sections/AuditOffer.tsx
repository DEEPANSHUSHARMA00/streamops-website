import { Button } from '../ui/Button';
import { CheckCircle2, ShieldCheck, Activity, LineChart, ServerCog } from 'lucide-react';
import { motion } from 'framer-motion';

export function AuditOffer() {
  const dimensions = [
    {
      icon: <LineChart className="w-5 h-5 text-primary" />,
      title: "Cost",
      desc: "Identify where infrastructure is overprovisioned, underutilized, duplicated, or economically unclear (cluster sizing, partition strategy, retention, managed usage, cross-region traffic, egress)."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-accent" />,
      title: "Reliability",
      desc: "Inspect where production systems may fail, lag, overload, or recover poorly (consumer lag, broker pressure, retry behavior, backpressure, alerting gaps)."
    },
    {
      icon: <Activity className="w-5 h-5 text-warning" />,
      title: "CDC Correctness",
      desc: "Examine how data changes move from sources into streaming platforms (snapshot strategy, offset management, schema changes, duplicate handling, ordering guarantees)."
    },
    {
      icon: <ServerCog className="w-5 h-5 text-success" />,
      title: "Modernization Readiness",
      desc: "Assess whether the architecture can support future scale, migration, and business-critical use cases (platform ownership, observability maturity, open-source feasibility)."
    }
  ];

  const deliverables = [
    "Cost leakage report",
    "Reliability risk map",
    "CDC failure-point analysis",
    "Architecture observations",
    "Operational maturity assessment",
    "Priority issue ranking",
    "30/60/90-day remediation roadmap",
    "Executive summary for leadership",
    "Technical action plan for engineering teams"
  ];

  return (
    <section id="audit" className="py-24 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="glass-panel rounded-2xl p-8 lg:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
            <div className="lg:col-span-5">
              <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-6 border border-primary/20">
                Signature Offer
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-textBase mb-6">
                Free 7-Day Kafka/Flink/CDC Cost & Reliability Audit
              </h2>
              <p className="text-lg text-textMuted mb-8 leading-relaxed">
                A focused diagnostic engagement for teams that need clarity before making larger architecture, migration, or cost decisions. Designed for companies already using, migrating to, or struggling with Kafka, Flink, CDC, Confluent, MSK, or relational databases.
              </p>
              <a href="#contact" className="inline-block mb-8 w-full sm:w-auto">
                <Button size="lg" className="w-full">Request Audit</Button>
              </a>
              
              <div className="p-5 bg-background/50 border border-white/5 rounded-lg backdrop-blur-sm mt-4">
                <h4 className="font-semibold text-textBase mb-2">The Audit Promise</h4>
                <p className="text-sm text-textMuted italic">
                  No generic slide deck. Every finding must connect to cost, reliability, correctness, scalability, modernization risk, operational ownership, or business impact.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h4 className="text-lg font-semibold text-textBase border-b border-border/50 pb-2">4 Dimensions of Review</h4>
                {dimensions.map((dim, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {dim.icon}
                      <span className="font-medium text-textBase">{dim.title}</span>
                    </div>
                    <p className="text-xs text-textMuted leading-relaxed pl-7">{dim.desc}</p>
                  </motion.div>
                ))}
              </div>
              
              <div>
                <h4 className="text-lg font-semibold text-textBase mb-4 border-b border-border/50 pb-2">Audit Deliverables</h4>
                <ul className="space-y-3">
                  {deliverables.map((item, i) => (
                    <motion.li 
                      key={i} 
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + (i * 0.05) }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm text-textBase font-medium">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
