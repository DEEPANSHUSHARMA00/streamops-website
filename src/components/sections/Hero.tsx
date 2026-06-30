import { Button } from '../ui/Button';
import { Activity, AlertCircle, TrendingDown, Database } from 'lucide-react';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[90vh] flex items-center">
      {/* Background Video */}
      <div className="absolute top-0 left-0 w-full h-full -z-20 overflow-hidden bg-background">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          preload="auto"
          className="absolute top-1/2 left-1/2 w-auto min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 object-cover opacity-[0.15] mix-blend-screen bg-slate-950"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-data-particles-flowing-in-cyberspace-4811-large.mp4" type="video/mp4" />
        </video>
        {/* Gradient overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background"></div>
      </div>
      
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-textBase leading-[1.1] mb-6">
              Real-Time Data Systems Should Not Become <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Expensive Black Boxes</span>
            </h1>
            <p className="text-lg text-textMuted mb-8 leading-relaxed">
              Kafka, Flink, and CDC platforms often become business-critical before they become well-understood. We help enterprise teams diagnose hidden cost, reliability, and operational risk across their streaming infrastructure before those issues become incidents, budget pressure, or failed modernization programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="w-full sm:w-auto">
                <Button size="lg" className="w-full">Book a Diagnostic Call</Button>
              </a>
              <a href="#audit" className="w-full sm:w-auto">
                <Button variant="secondary" size="lg" className="w-full">View the Free 7-Day Audit</Button>
              </a>
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/5">
              <p className="text-sm font-medium text-textMuted italic">
                "Real-time systems fail slowly before they fail publicly."
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative w-full"
          >
            {/* Abstract Dashboard Visual */}
            <div className="glass-panel p-4 sm:p-6 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary opacity-50"></div>
              
              <div className="flex items-center justify-between mb-8 border-b border-border/50 pb-4">
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-accent" />
                  <span className="text-sm font-semibold text-textBase uppercase tracking-wider hidden sm:inline">Pipeline Intelligence</span>
                  <span className="text-sm font-semibold text-textBase uppercase tracking-wider sm:hidden">Intelligence</span>
                </div>
                <div className="flex gap-2">
                  <span className="h-2 w-2 rounded-full bg-danger animate-pulse"></span>
                  <span className="h-2 w-2 rounded-full bg-success"></span>
                  <span className="h-2 w-2 rounded-full bg-success"></span>
                </div>
              </div>

              <div className="space-y-6">
                {/* Metric row */}
                <div className="grid grid-cols-2 gap-2 sm:gap-4">
                  <div className="bg-background/50 rounded-lg p-3 sm:p-4 border border-border/50 backdrop-blur-sm">
                    <div className="flex items-center gap-2 text-textMuted mb-2">
                      <TrendingDown className="h-4 w-4 text-danger shrink-0" />
                      <span className="text-[10px] sm:text-xs">Cost Leakage Detected</span>
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-textBase">$14,200<span className="text-xs sm:text-sm font-normal text-textMuted">/mo</span></div>
                    <div className="text-[10px] sm:text-xs text-danger mt-1">Confluent Cloud Egress High</div>
                  </div>
                  
                  <div className="bg-background/50 rounded-lg p-3 sm:p-4 border border-border/50 backdrop-blur-sm">
                    <div className="flex items-center gap-2 text-textMuted mb-2">
                      <AlertCircle className="h-4 w-4 text-warning shrink-0" />
                      <span className="text-[10px] sm:text-xs">CDC Reliability Risk</span>
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-textBase">High</div>
                    <div className="text-[10px] sm:text-xs text-warning mt-1">Debezium Snapshot Delay</div>
                  </div>
                </div>

                {/* Flow Diagram Concept */}
                <div className="bg-background/50 rounded-lg p-4 sm:p-6 border border-border/50 backdrop-blur-sm overflow-x-auto">
                  <div className="flex items-center justify-between min-w-[300px]">
                    <div className="flex flex-col items-center gap-2">
                      <div className="h-10 w-10 rounded-lg bg-surface/80 flex items-center justify-center border border-border shadow-glow">
                        <Database className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-[10px] sm:text-xs text-textMuted">Source</span>
                    </div>
                    
                    <div className="flex-1 px-2 sm:px-4 relative">
                      <div className="h-[2px] w-full bg-border relative overflow-hidden">
                        <div className="absolute top-0 left-0 h-full bg-primary w-1/3 animate-[slide_2s_ease-in-out_infinite]"></div>
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                      <div className="h-10 w-10 rounded-lg bg-surface/80 flex items-center justify-center border border-border">
                        <Activity className="h-5 w-5 text-accent" />
                      </div>
                      <span className="text-[10px] sm:text-xs text-textMuted">Kafka</span>
                    </div>

                    <div className="flex-1 px-2 sm:px-4 relative">
                      <div className="h-[2px] w-full bg-border relative overflow-hidden">
                        <div className="absolute top-0 left-0 h-full bg-danger w-1/2 animate-[slide_3s_ease-in-out_infinite_reverse]"></div>
                      </div>
                      <div className="absolute -top-4 sm:-top-3 left-1/2 -translate-x-1/2 bg-surface text-danger text-[8px] sm:text-[10px] px-1 sm:px-2 py-0.5 rounded border border-danger/30 whitespace-nowrap">Lag Detected</div>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                      <div className="h-10 w-10 rounded-lg bg-surface/80 flex items-center justify-center border border-border shadow-glow">
                        <Database className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-[10px] sm:text-xs text-textMuted">Sink</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -z-10 top-4 right-4 sm:top-10 sm:-right-10 w-full h-full border border-border/30 rounded-xl hidden sm:block"></div>
          </motion.div>
        </div>
      </div>
      
      <style>{`
        @keyframes slide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
      
      {/* Client / Tech Stack Logo Bar */}
      <div className="absolute bottom-0 left-0 w-full bg-background/80 backdrop-blur-md border-t border-white/5 py-4 lg:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-sm font-medium text-textMuted uppercase tracking-wider whitespace-nowrap">Specialized Expertise</span>
            
            <div className="flex flex-wrap justify-center sm:justify-end items-center gap-8 lg:gap-12 opacity-60 hover:opacity-100 transition-opacity duration-500">
              {/* Apache Kafka */}
              <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all duration-300">
                <img src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/apachekafka.svg" alt="Kafka" className="h-6 lg:h-7 invert" />
                <span className="font-bold text-lg tracking-tight hidden md:inline-block">Kafka</span>
              </div>
              
              {/* Apache Flink */}
              <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all duration-300">
                <img src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/apacheflink.svg" alt="Flink" className="h-6 lg:h-7 invert" />
              </div>
              
              {/* Confluent */}
              <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all duration-300">
                <img src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/confluent.svg" alt="Confluent" className="h-6 lg:h-7 invert" />
                <span className="font-bold text-lg tracking-tight hidden md:inline-block">Confluent</span>
              </div>

              {/* Debezium (Text based since icon is niche) */}
              <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all duration-300">
                <span className="font-bold text-xl tracking-tighter italic">Debezium</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
