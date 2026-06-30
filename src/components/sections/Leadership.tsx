import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export function Leadership() {
  return (
    <section id="leadership" className="py-24 bg-surface border-t border-border/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-6">
            <Users className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-textBase mb-6">Leadership</h2>
          <p className="text-lg text-textMuted max-w-3xl mx-auto">
            Built by technical and operating founders. We believe real-time data infrastructure problems require both deep engineering judgment and disciplined business execution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full bg-background border-border/50">
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-primary/30 shadow-[0_0_15px_rgba(56,189,248,0.2)] shrink-0">
                    <img 
                      src="/images/deepanshu.jpeg" 
                      alt="Deepanshu Sharma" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">Deepanshu Sharma</CardTitle>
                      <a href="https://www.linkedin.com/in/deepanshu-sharma-53205a174/" target="_blank" rel="noopener noreferrer" className="text-textMuted hover:text-[#0a66c2] transition-colors" title="LinkedIn Profile" aria-label="Deepanshu Sharma LinkedIn Profile">
                        <LinkedinIcon className="h-5 w-5" />
                      </a>
                    </div>
                    <p className="text-sm font-medium text-primary mt-1 leading-tight">Founder & Principal Consultant</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-textMuted leading-relaxed mb-4">
                  Deepanshu leads technical strategy, architecture diagnosis, and delivery quality at StreamOps Intelligence. He specializes in Kafka, Flink, CDC, Debezium, Kafka Connect, Redis, Spring Boot, OpenSearch, and real-time enterprise data systems.
                </p>
                <p className="text-sm text-textMuted leading-relaxed">
                  His work focuses on helping teams identify cost leaks, reliability risks, CDC failure points, and modernization gaps in business-critical streaming infrastructure.
                </p>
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
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-accent/30 shadow-[0_0_15px_rgba(45,212,191,0.2)] shrink-0">
                    <img 
                      src="/images/prahalad.jpeg" 
                      alt="Prahalad Singh Tomar" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">Prahalad Singh Tomar</CardTitle>
                      <a href="https://www.linkedin.com/in/prahalad-singh-tomar-10407214b/" target="_blank" rel="noopener noreferrer" className="text-textMuted hover:text-[#0a66c2] transition-colors" title="LinkedIn Profile" aria-label="Prahalad Singh Tomar LinkedIn Profile">
                        <LinkedinIcon className="h-5 w-5" />
                      </a>
                    </div>
                    <p className="text-sm font-medium text-accent mt-1 leading-tight">Co-Founder, Market Intelligence & Client Operations</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-textMuted leading-relaxed mb-4">
                  Prahalad leads the operating system behind StreamOps Intelligence: market research, signal ingestion, lead qualification, client coordination, proposal workflow, and execution discipline.
                </p>
                <p className="text-sm text-textMuted leading-relaxed">
                  His focus is making sure the company continuously detects real market pain, converts the right opportunities into client conversations, and maintains a reliable operating rhythm from first signal to delivered outcome.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
