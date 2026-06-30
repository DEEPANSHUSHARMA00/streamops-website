
import { motion } from 'framer-motion';

export function WhoWeHelp() {
  const icps = [
    {
      title: "Banks & Financial Institutions",
      desc: "Real-time data systems must be reliable, auditable, and carefully modernized. We help teams reduce risk across Kafka, CDC, event-driven integration, core banking data flows, and near real-time reporting."
    },
    {
      title: "Fintech Companies",
      desc: "Fintech platforms often grow faster than their infrastructure governance. We help teams identify streaming bottlenecks, CDC reliability issues, cost leaks, and operational risks before they affect customers."
    },
    {
      title: "Enterprise Data Platforms",
      desc: "Large data teams need streaming infrastructure that can support multiple products and consumers. We help platform teams improve Kafka, Flink, and CDC foundations so internal teams can build with confidence."
    },
    {
      title: "SaaS & Event-Driven Companies",
      desc: "As SaaS systems become more event-driven, Kafka and streaming pipelines become core dependencies. We help engineering leaders understand where the architecture is creating hidden operational risk."
    }
  ];

  const personas = [
    {
      role: "For CTOs",
      desc: "You need real-time infrastructure that supports growth without becoming a cost or reliability liability. We identify technically fragile or economically inefficient systems."
    },
    {
      role: "For Heads of Data Platform",
      desc: "You need to keep Kafka, Flink, and CDC systems reliable while supporting more teams. We help you find the bottlenecks and architectural decisions that matter most."
    },
    {
      role: "For Platform Engineering Leaders",
      desc: "You need fewer recurring incidents and better visibility. We inspect production realities: lag, alerts, connectors, failure recovery, deployment patterns, and ownership gaps."
    },
    {
      role: "For FinOps Leaders",
      desc: "You need to understand why streaming infrastructure costs what it costs. We help connect Kafka, MSK, connector, and traffic patterns to actual business value and waste."
    }
  ];

  return (
    <section className="py-24 bg-background border-t border-border/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-textBase mb-6">Who We Help</h2>
          <p className="text-lg text-textMuted max-w-3xl mx-auto">
            We partner with organizations whose real-time data platforms have become too critical to fail and too expensive to ignore.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-textBase mb-8 border-b border-white/10 pb-4">Company Profiles</h3>
            {icps.map((icp, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <h4 className="text-lg font-medium text-primary mb-2">{icp.title}</h4>
                <p className="text-sm text-textMuted leading-relaxed">{icp.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-textBase mb-8 border-b border-white/10 pb-4">Buyer Profiles</h3>
            {personas.map((persona, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (i * 0.1) }}
                className="glass-panel p-5 rounded-lg border border-white/5"
              >
                <h4 className="text-md font-semibold text-textBase mb-2">{persona.role}</h4>
                <p className="text-sm text-textMuted">{persona.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
