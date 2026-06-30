
import { Activity } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl tracking-tight text-textBase">
                StreamOps<span className="text-primary font-normal">Intelligence</span>
              </span>
            </div>
            <p className="text-textMuted max-w-sm mb-6">
              Real-time data cost, reliability, and modernization intelligence.
            </p>
            <p className="text-sm text-textMuted">
              Kafka, Flink, CDC, and streaming infrastructure specialists.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-textBase mb-4">Navigation</h4>
            <ul className="space-y-3">
              <li><a href="#problems" className="text-sm text-textMuted hover:text-primary transition-colors">Problems</a></li>
              <li><a href="#audit" className="text-sm text-textMuted hover:text-primary transition-colors">Audit</a></li>
              <li><a href="#services" className="text-sm text-textMuted hover:text-primary transition-colors">Services</a></li>
              <li><a href="#partners" className="text-sm text-textMuted hover:text-primary transition-colors">Partners</a></li>
              <li><a href="#process" className="text-sm text-textMuted hover:text-primary transition-colors">Process</a></li>
              <li><a href="#intelligence" className="text-sm text-textMuted hover:text-primary transition-colors">Intelligence</a></li>
              <li><a href="#leadership" className="text-sm text-textMuted hover:text-primary transition-colors">Leadership</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-textBase mb-4">Connect</h4>
            <ul className="space-y-3">
              <li><a href="mailto:hello@streamopsintel.com" className="text-sm text-textMuted hover:text-primary transition-colors">hello@streamopsintel.com</a></li>
              <li><a href="#contact" className="text-sm text-textMuted hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="https://www.linkedin.com/in/deepanshu-sharma-53205a174/" target="_blank" rel="noopener noreferrer" className="text-sm text-textMuted hover:text-[#0a66c2] transition-colors">LinkedIn (Deepanshu)</a></li>
              <li><a href="https://www.linkedin.com/in/prahalad-singh-tomar-10407214b/" target="_blank" rel="noopener noreferrer" className="text-sm text-textMuted hover:text-[#0a66c2] transition-colors">LinkedIn (Prahalad)</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-textMuted">
            &copy; {new Date().getFullYear()} StreamOps Intelligence. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
