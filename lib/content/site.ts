export const brand = {
  name: "Marketryz",
  tagline: "Engineering Intelligence. Empowering Transformation.",
  tagline2: "Your Technology Partner for an Intelligent Future.",
  vision: "To enable an intelligent digital future through innovative, reliable and accessible technology solutions.",
  mission: "To empower organizations with advanced artificial intelligence, software engineering and quality-driven technology services that create sustainable business value.",
};
/* Unconfirmed details stay empty until set in the environment. */
export const contact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS || "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  booking: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  brochure: process.env.NEXT_PUBLIC_BROCHURE_URL || "",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  x: process.env.NEXT_PUBLIC_X_URL || "",
  youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "",
};
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const methodology: [string, string, string, string][] = [
  ["Discover", "Understand goals, users, constraints and existing systems.", "Discovery brief", "Product"],
  ["Strategize", "Choose priorities, architecture direction and success measures.", "Roadmap and backlog", "Agile"],
  ["Design", "Prototype experiences and design the system, threats included.", "Prototypes and architecture", "DevSecOps"],
  ["Develop", "Build in short increments with code review and demos.", "Working software", "Agile"],
  ["Test", "Verify function, performance, security and accessibility.", "Quality report", "Quality engineering"],
  ["Deploy", "Release through automated pipelines with rollback ready.", "Production release", "DevSecOps"],
  ["Optimize", "Measure real use, then tune cost, speed and outcomes.", "Improvement backlog", "Continuous improvement"],
  ["Support", "Monitor, patch and evolve against agreed service levels.", "Service reports", "Continuous improvement"],
];
export const why: [string, string][] = [
  ["AI-first engineering", "We ask where intelligence can help at design time, and say so when it cannot."],
  ["End-to-end capability", "Strategy, design, build, test, cloud and support under one accountable team."],
  ["Quality-driven development", "Testing is planned with the feature, not after it."],
  ["Scalable architecture", "Clear boundaries so systems can grow without a rewrite."],
  ["Security-focused engineering", "Threat modelling, least privilege and reviewed dependencies."],
  ["Flexible engagement", "Project, team or service models that can change as you do."],
  ["Transparent communication", "Shared boards, regular demos and early notice of risks."],
  ["Agile delivery", "Short cycles that let priorities move without chaos."],
  ["Business-oriented solutions", "Success is defined by your outcome, not our output."],
  ["Long-term support", "Documentation, maintenance and roadmap help after launch."],
];
/* name, best for, scope, billing, flexibility 1-5, client management effort 1-5 */
export const models: [string, string, string, string, number, number][] = [
  ["Fixed-price project", "Well-defined scope and deliverables", "Agreed up front", "By milestone", 1, 2],
  ["Time and material", "Evolving requirements", "Reprioritised each sprint", "Actual effort", 5, 3],
  ["Dedicated development team", "Ongoing product roadmaps", "Backlog you steer", "Monthly per team", 4, 3],
  ["Dedicated QA team", "Continuous release quality", "Test strategy and coverage", "Monthly per team", 4, 2],
  ["Staff augmentation", "Specific skills inside your team", "Directed by you", "Per person", 4, 5],
  ["Managed IT services", "Running and supporting systems", "Service catalogue and SLAs", "Recurring fee", 2, 1],
  ["Technology consulting", "Decisions, reviews and roadmaps", "Defined questions", "Fixed or daily", 3, 2],
  ["Long-term partnership", "Multi-year transformation", "Shared roadmap", "Blended", 5, 2],
];
export const tech: Record<string, string[]> = {
  Frontend: "React,Angular,Vue.js,Next.js,TypeScript,Tailwind CSS".split(","),
  Backend: "Node.js,Java,Spring Boot,Python,.NET,FastAPI,GraphQL".split(","),
  Mobile: "Flutter,React Native,Kotlin,Swift".split(","),
  "Artificial intelligence": "PyTorch,TensorFlow,LangChain,LlamaIndex,Hugging Face,OpenAI,Anthropic Claude".split(","),
  Databases: "PostgreSQL,MySQL,MongoDB,Redis,SQL Server,pgvector".split(","),
  Cloud: "AWS,Microsoft Azure,Google Cloud,Supabase".split(","),
  DevOps: "Docker,Kubernetes,Terraform,GitHub Actions,Azure DevOps,Prometheus,Grafana".split(","),
  Testing: "Selenium,Playwright,Cypress,Appium,Postman,REST Assured,JMeter,k6,TestNG".split(","),
  Cybersecurity: "OWASP ZAP,Burp Suite,Trivy,SonarQube,Microsoft Entra ID".split(","),
  "Data analytics": "Power BI,Tableau,Apache Spark,Kafka,dbt,Airflow,Snowflake,BigQuery".split(","),
};
export const marquee = "React,Angular,Vue.js,Next.js,Java,Spring Boot,Python,Node.js,.NET,Flutter,AWS,Microsoft Azure,Google Cloud,Docker,Kubernetes,Selenium,Playwright,Appium,Postman,JMeter".split(",");
export const departments = ["Software development","Artificial intelligence","Quality assurance","Cloud and DevOps","Data science","Cybersecurity","Business analysis","UI/UX design","Sales and business development"];
export type Job = { slug: string; title: string; department: string; location: string; experience: string; type: string; description: string };
/* Publish only real openings (here or through the admin portal). */
export const staticJobs: Job[] = [];
