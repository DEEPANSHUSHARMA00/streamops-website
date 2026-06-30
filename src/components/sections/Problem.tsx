import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { motion } from 'framer-motion';

export function Problem() {
  const problems = [
    {
      title: "Kafka Cost Growth",
      content: "Kafka and managed streaming costs can rise through overprovisioned clusters, inefficient partitioning, long retention windows, unnecessary replication, connector overhead, cross-region traffic, and weak ownership of usage. The issue is rarely one large mistake. It is usually many small choices compounding over time."
    },
    {
      title: "Confluent & Managed Spend Pressure",
      content: "Managed platforms can be valuable, but they can also become difficult to justify when workloads grow, connector usage expands, network costs increase, or teams cannot clearly map spend to business value. We help teams understand whether the current platform is correctly sized, correctly used, and economically defensible."
    },
    {
      title: "CDC Instability",
      content: "CDC failures rarely appear as one clean error. They show up as delayed records, duplicate events, broken ordering, schema mismatches, offset issues, reconciliation gaps, and downstream trust problems. In financial and operational systems, these are not minor technical problems."
    },
    {
      title: "Flink Production Risk",
      content: "Flink jobs may work in development and fail under production conditions. Checkpointing, state backend choice, parallelism, backpressure, restart strategies, deployment model, and observability all determine whether Flink becomes a reliable streaming engine or a recurring incident source."
    },
    {
      title: "Lack of Observability",
      content: "Many teams have dashboards but not operational intelligence. They can see CPU, memory, lag, or throughput, but they cannot easily answer: Which pipeline is business-critical? Which connector is most fragile? Which topic creates the most downstream risk?"
    },
    {
      title: "Modernization Without Control",
      content: "Banks and enterprises often need to modernize legacy systems without breaking existing operations. This creates pressure to connect old systems with new platforms using CDC, event streaming, XML transformation, API layers, and real-time data movement. The risk is high because both worlds must coexist."
    }
  ];

  return (
    <section id="problems" className="py-24 bg-background relative border-t border-border/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-textBase mb-6 leading-tight">
            When Real-Time Data Becomes Critical, Small Failures Become Expensive
          </h2>
          <div className="text-lg text-textMuted space-y-4">
            <p>Real-time infrastructure usually starts as an engineering initiative.</p>
            <p>Then it becomes a platform. Then it becomes a dependency.</p>
            <p className="text-primary font-medium">Then it becomes something the business cannot afford to break. That is where the problems begin.</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((prob, idx) => (
            <Card key={idx} delay={idx * 0.1} className="flex flex-col h-full border-border/50 hover:border-primary/50">
              <CardHeader>
                <CardTitle className="text-lg text-primary">{prob.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col gap-4">
                <p className="text-sm leading-relaxed">{prob.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
