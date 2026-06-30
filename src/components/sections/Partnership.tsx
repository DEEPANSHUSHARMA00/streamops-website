import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export function Partnership() {
  const benefits = [
    "Kafka observability and operational visibility",
    "Broker, topic, and consumer health monitoring",
    "Reliability risk detection",
    "Performance and capacity insight",
    "Open-source Kafka operations",
    "Confluent-to-open-source feasibility assessment",
    "Cost and reliability improvement",
    "Production readiness for Kafka environments"
  ];

  const targetAudience = [
    "running open-source Kafka",
    "evaluating alternatives to fully managed streaming platforms",
    "struggling with Kafka visibility and operational control",
    "trying to reduce streaming infrastructure cost",
    "building internal platform engineering capability",
    "moving from reactive Kafka support to proactive Kafka operations"
  ];

  return (
    <section id="partners" className="py-24 bg-surface border-t border-border/30 overflow-hidden relative">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-8">
            <a 
              href="https://axonops.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block px-6 py-3 rounded-xl bg-surface/80 border border-primary/30 shadow-[0_0_20px_rgba(56,189,248,0.2)] hover:shadow-[0_0_30px_rgba(56,189,248,0.4)] hover:-translate-y-1 transition-all duration-300"
              title="Visit AxonOps"
            >
              <span className="text-2xl font-bold tracking-tight text-white">
                Axon<span className="text-primary">Ops</span>
              </span>
            </a>
          </div>
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-6 border border-primary/20">
            Strategic Partnership
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-textBase mb-6">
            AxonOps Partnership
          </h2>
          <p className="text-lg text-textMuted max-w-3xl mx-auto leading-relaxed">
            StreamOps Intelligence is partnered with AxonOps to help enterprises operate Kafka and open-source streaming infrastructure with stronger visibility, reliability, and cost control.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full bg-background border-border/50">
              <CardHeader>
                <CardTitle className="text-xl">What this helps with</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-textMuted mb-6">
                  AxonOps provides operational intelligence for Kafka environments, helping teams understand cluster health, broker performance, topic behavior, consumer activity, and reliability risks across production streaming systems.
                </p>
                <ul className="space-y-3">
                  {benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm text-textBase">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Card className="h-full bg-background border-border/50">
              <CardHeader>
                <CardTitle className="text-xl">Where it fits</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-textMuted mb-6">
                  Through this partnership, StreamOps Intelligence helps teams assess, implement, and operationalize AxonOps as part of a broader Kafka reliability and cost optimization strategy. This is especially relevant for teams that are:
                </p>
                <ul className="space-y-3">
                  {targetAudience.map((audience, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0 shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
                      <span className="text-sm text-textBase">{audience}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center bg-background/50 border border-white/5 p-8 rounded-xl backdrop-blur-sm max-w-4xl mx-auto shadow-sm"
        >
          <h3 className="text-xl font-bold text-textBase mb-3">Want better visibility into your Kafka environment?</h3>
          <p className="text-textMuted mb-6">Book a Kafka operations diagnostic with StreamOps Intelligence.</p>
          <a href="#contact">
            <Button size="lg">Book Diagnostic Call</Button>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
