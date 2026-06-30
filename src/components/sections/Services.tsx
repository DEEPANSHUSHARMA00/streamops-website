import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';

export function Services() {
  const services = [
    {
      title: "Kafka Cost Optimization",
      desc: "Kafka cost problems often hide inside technical decisions. Partition count, replication factor, retention policy, connector design, cluster sizing, network movement, observability strategy, and managed service configuration all affect cost. We help teams understand where Kafka spend is justified, where it is wasteful, and where architecture changes can reduce cost without increasing risk.",
      tags: [
        { label: "Confluent Cloud", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/confluent.svg" },
        { label: "AWS MSK", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonaws.svg" },
        { label: "Self-managed" },
        { label: "Aiven" }
      ]
    },
    {
      title: "CDC Modernization",
      desc: "CDC is one of the most valuable and fragile parts of real-time data architecture. When designed well, it moves data with low latency and high trust. When designed poorly, it creates duplicates, delays, broken schemas, and reconciliation issues. We help teams design and stabilize CDC pipelines across Oracle, PostgreSQL, Debezium, Kafka Connect, and OpenSearch.",
      tags: [
        { label: "Debezium" },
        { label: "Kafka Connect", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/apachekafka.svg" },
        { label: "Oracle", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/oracle.svg" },
        { label: "PostgreSQL", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/postgresql.svg" },
        { label: "OpenSearch", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/opensearch.svg" }
      ]
    },
    {
      title: "Flink Production Readiness",
      desc: "Flink is powerful, but production Flink requires disciplined engineering. We review checkpointing, state management, parallelism, backpressure, restart behavior, deployment model, and scaling strategy. The goal is to make Flink jobs more stable, observable, and operationally safe for business-critical pipelines.",
      tags: [
        { label: "Apache Flink", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/apacheflink.svg" },
        { label: "Checkpointing" },
        { label: "Backpressure" },
        { label: "State Backends" }
      ]
    },
    {
      title: "Real-Time Banking Modernization",
      desc: "Banks and financial institutions cannot modernize casually. Legacy systems, XML transformations, core banking platforms, and regulatory reporting must be connected carefully. We help banking and fintech teams design safer real-time data movement patterns using Kafka, CDC, event-driven architecture, and controlled roadmaps.",
      tags: [
        { label: "Core Banking" },
        { label: "Event-Driven" },
        { label: "Legacy Integration" }
      ]
    },
    {
      title: "Streaming Reliability Advisory",
      desc: "Some teams do not need a one-time audit. They need ongoing technical judgment. StreamOps Intelligence provides recurring advisory for platform teams responsible for Kafka, Flink, CDC, and event-driven infrastructure. This includes architecture review, incident prevention, implementation guidance, and cost-risk tradeoff analysis.",
      tags: [
        { label: "Platform Teams" },
        { label: "Architecture Review" },
        { label: "Incident Prevention" }
      ]
    }
  ];

  return (
    <section id="services" className="py-24 bg-background border-t border-border/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-textBase mb-6">
            Implementation & Advisory Services
          </h2>
          <p className="text-lg text-textMuted max-w-3xl">
            We do not treat Kafka, Flink, CDC, and cloud cost as separate topics. In production, they are connected. A bad partitioning strategy can become a cost problem. A weak CDC design can become a correctness problem.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {services.map((svc, idx) => (
            <Card key={idx} delay={idx * 0.1} className={`bg-surface/30 ${idx === services.length - 1 ? 'lg:col-span-2' : ''}`}>
              <CardHeader>
                <CardTitle className="text-primary">{svc.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed mb-6">{svc.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {svc.tags.map((tag, i) => (
                    <span key={i} className="flex items-center gap-1.5 text-xs px-2.5 py-1 bg-background/50 border border-white/5 rounded-md text-textMuted hover:text-textBase hover:border-white/10 transition-colors">
                      {tag.icon && <img src={tag.icon} alt="" className="h-3.5 w-3.5 invert opacity-70" />}
                      {tag.label}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
