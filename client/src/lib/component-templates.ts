export interface ComponentTemplate {
  label: string;
  icon: string;
  color: string;
  subtitle: string;
  width: number;
  height: number;
  properties: Record<string, any>;
}

export const componentTemplates: Record<string, ComponentTemplate> = {
  // Client Side
  client: {
    label: "Mobile App",
    icon: "fa-mobile-alt",
    color: "text-blue-600",
    subtitle: "iOS/Android",
    width: 120,
    height: 80,
    properties: { category: "client" }
  },
  web: {
    label: "Web Browser",
    icon: "fa-desktop",
    color: "text-blue-600",
    subtitle: "React/Vue/Angular",
    width: 120,
    height: 80,
    properties: { category: "client" }
  },

  // Infrastructure
  loadbalancer: {
    label: "Load Balancer",
    icon: "fa-balance-scale",
    color: "text-green-600",
    subtitle: "NGINX/ALB",
    width: 120,
    height: 80,
    properties: { category: "infrastructure" }
  },
  cdn: {
    label: "CDN",
    icon: "fa-globe",
    color: "text-green-600",
    subtitle: "CloudFlare/CloudFront",
    width: 120,
    height: 80,
    properties: { category: "infrastructure" }
  },
  apigateway: {
    label: "API Gateway",
    icon: "fa-door-open",
    color: "text-green-600",
    subtitle: "Kong/AWS API Gateway",
    width: 120,
    height: 80,
    properties: { category: "infrastructure" }
  },

  // Services
  apiserver: {
    label: "API Server",
    icon: "fa-server",
    color: "text-purple-600",
    subtitle: "Node.js/Express",
    width: 120,
    height: 80,
    properties: { category: "service" }
  },
  microservice: {
    label: "Microservice",
    icon: "fa-cubes",
    color: "text-purple-600",
    subtitle: "Kubernetes Pod",
    width: 120,
    height: 80,
    properties: { category: "service" }
  },
  worker: {
    label: "Background Worker",
    icon: "fa-cog",
    color: "text-purple-600",
    subtitle: "Celery/Sidekiq",
    width: 120,
    height: 80,
    properties: { category: "service" }
  },

  // Storage
  database: {
    label: "SQL Database",
    icon: "fa-database",
    color: "text-orange-600",
    subtitle: "PostgreSQL/MySQL",
    width: 120,
    height: 80,
    properties: { category: "storage", type: "sql" }
  },
  nosql: {
    label: "NoSQL Database",
    icon: "fa-leaf",
    color: "text-orange-600",
    subtitle: "MongoDB/DynamoDB",
    width: 120,
    height: 80,
    properties: { category: "storage", type: "nosql" }
  },
  cache: {
    label: "Cache",
    icon: "fa-tachometer-alt",
    color: "text-orange-600",
    subtitle: "Redis/Memcached",
    width: 120,
    height: 80,
    properties: { category: "storage", type: "cache" }
  },
  objectstore: {
    label: "Object Storage",
    icon: "fa-box",
    color: "text-orange-600",
    subtitle: "S3/GCS",
    width: 120,
    height: 80,
    properties: { category: "storage", type: "object" }
  },

  // Messaging
  queue: {
    label: "Message Queue",
    icon: "fa-list",
    color: "text-red-600",
    subtitle: "RabbitMQ/SQS",
    width: 120,
    height: 80,
    properties: { category: "messaging", type: "queue" }
  },
  pubsub: {
    label: "Pub/Sub",
    icon: "fa-broadcast-tower",
    color: "text-red-600",
    subtitle: "Google Pub/Sub",
    width: 120,
    height: 80,
    properties: { category: "messaging", type: "pubsub" }
  },
  kafka: {
    label: "Kafka",
    icon: "fa-stream",
    color: "text-red-600",
    subtitle: "Apache Kafka",
    width: 120,
    height: 80,
    properties: { category: "messaging", type: "stream" }
  },
};
