export type Sub = { slug: string; title: string; summary: string };
export type Category = {
  slug: string; code: string; title: string; short: string; icon: string; summary: string; overview: string;
  capabilities: string[]; challenges: [string, string][]; stack: string[]; benefits: [string, string][];
  useCases: [string, string][]; faqs: [string, string][]; subs: Sub[]; related: string[];
};
export const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/* "Title :: what we do" per line */
const subs = (t: string): Sub[] => t.trim().split("\n").map((l) => { const [title, summary] = l.split(" :: "); return { slug: slugify(title), title, summary }; });
const pairs = (t: string): [string, string][] => t.trim().split("\n").map((l) => l.split(" :: ") as [string, string]);
const list = (t: string) => t.split(", ");

export const categories: Category[] = [
{ slug: "artificial-intelligence", code: "A", title: "Artificial Intelligence & Generative AI", short: "AI & Generative AI", icon: "BrainCircuit",
 summary: "Agents, language models and machine learning engineered into the way your business already works.",
 overview: "We take AI from an interesting prototype to a dependable system: grounded in your data, evaluated against clear criteria, integrated with your applications and operated with the same discipline as any production software.",
 capabilities: list("Agentic and multi-agent systems, RAG and LLM integration, Computer vision and document AI, MLOps, LLMOps and evaluation"),
 challenges: pairs(`Pilots that never reach production :: Demos impress, but there is no path to accuracy targets, integration or ownership.
Answers you cannot trust :: Models without grounding in your own content produce confident mistakes.
Data that may not leave :: Regulatory or contractual limits rule out sending information to public services.`),
 stack: list("Python, PyTorch, TensorFlow, LangChain, LlamaIndex, OpenAI, Anthropic Claude, Hugging Face, pgvector, MLflow, FastAPI"),
 benefits: pairs(`Measured accuracy :: Every release is scored against an evaluation set agreed with your team.
Human oversight :: Approval steps and escalation paths are designed in wherever a mistake would be costly.
Deployment choice :: Cloud, private cloud or fully offline, matched to your data obligations.`),
 useCases: pairs(`Banking :: Document checks and service assistants with reviewable decision trails.
Healthcare :: Intake document extraction with clinician sign-off.
Retail :: Product discovery assistants and demand forecasting.`),
 faqs: pairs(`How do you reduce incorrect answers? :: We ground responses in approved sources, cite them, test against an evaluation set and route low-confidence cases to people. No model is error-free, so the workflow is designed with that in mind.
Can AI run without internet access? :: Yes. Open-weight models can be deployed on your own infrastructure when the use case and hardware allow it.
Do we need to fine-tune a model? :: Often not. Retrieval and careful prompting solve many problems; we recommend fine-tuning only when evaluation shows a clear gap.`),
 subs: subs(`AI consulting :: Identify where AI creates real value, assess data readiness and sequence a practical roadmap.
Generative AI development :: Build applications that draft, summarise, classify and reason over your business content.
Agentic AI development :: Design agents that plan multi-step tasks and use tools within clearly bounded permissions.
Multi-agent AI systems :: Coordinate specialised agents with shared context, hand-offs and supervision.
AI-powered business automation :: Combine models with workflow engines to handle judgement-heavy process steps.
Custom AI agents :: Purpose-built agents for operations, research, support or engineering teams.
Large language model integration :: Connect commercial or open-weight models to your products through secure, observable APIs.
RAG-based applications :: Retrieval-augmented systems that answer from your documents and show their sources.
AI chatbots :: Web and messaging assistants that resolve routine questions and hand off gracefully.
Conversational AI :: Multi-turn dialogue design with intent handling, memory and escalation.
AI voice assistants :: Speech interfaces that understand requests and complete actions.
AI telecalling solutions :: Consent-aware automated calling for reminders, qualification and follow-ups.
Natural language processing :: Extract entities, sentiment and meaning from unstructured text.
Computer vision :: Detection, inspection and recognition from images and video.
OCR and intelligent document processing :: Turn scans and PDFs into validated, structured data.
Predictive analytics :: Forecast demand, risk and churn from historical patterns.
Machine learning development :: End-to-end model development from feature design to serving.
Deep learning solutions :: Neural architectures for vision, speech and complex signals.
Private and offline AI solutions :: Models that run inside your network, with no external data transfer.
AI model fine-tuning :: Adapt models to domain language and formats, verified by evaluation.
AI integration with enterprise applications :: Embed AI inside ERP, CRM, ticketing and document systems.
AI governance and evaluation :: Policies, test suites, red-teaming and monitoring for responsible use.
MLOps and LLMOps :: Versioning, deployment, monitoring and cost control for models and prompts.`),
 related: ["data-engineering", "digital-transformation", "quality-engineering"] },

{ slug: "software-development", code: "B", title: "Software Development", short: "Software Development", icon: "CodeXml",
 summary: "Web, mobile and enterprise products built on architecture that can grow with you.",
 overview: "Cross-functional teams design, build and ship software in short, reviewable increments, with testing, security and deployment automation part of the work from the first sprint.",
 capabilities: list("Web and mobile products, Enterprise and SaaS platforms, APIs and microservices, Legacy modernisation"),
 challenges: pairs(`Off-the-shelf limits :: Packaged tools force teams to work around them.
Slowing delivery :: Accumulated technical debt makes each change riskier than the last.
Disconnected systems :: Data is re-keyed between applications that do not talk to each other.`),
 stack: list("TypeScript, React, Next.js, Angular, Vue.js, Node.js, Java, Spring Boot, .NET, Python, Flutter, React Native, PostgreSQL"),
 benefits: pairs(`Fit to your process :: Software shaped around how your organisation actually operates.
Visible progress :: Working increments you can review every sprint.
Maintainable by design :: Typed, tested, documented code your own teams can take over.`),
 useCases: pairs(`Logistics :: Dispatch and tracking portals with mobile driver apps.
Education :: Learning platforms with assessment and reporting.
SaaS :: Multi-tenant products with billing and role-based access.`),
 faqs: pairs(`Who owns the source code? :: Ownership and licensing are set out in the contract; transfer of bespoke code to the client is a common arrangement.
Can you take over an existing codebase? :: Yes. We start with a code and architecture review and agree a stabilisation plan.
How do you estimate? :: A discovery phase produces a scoped backlog; estimates are given as ranges and refined as uncertainty reduces.`),
 subs: subs(`Custom software development :: Bespoke systems designed around your processes and constraints.
Enterprise application development :: Secure, integrated applications for large user bases and complex rules.
Full-stack development :: One team accountable from interface to database.
Web application development :: Fast, accessible browser applications.
Mobile application development :: Native and cross-platform apps for customers and field teams.
Android development :: Kotlin applications tuned to the range of Android devices.
iOS development :: Swift applications that follow Apple platform conventions.
Flutter development :: A single Dart codebase for Android, iOS and web.
React Native development :: Cross-platform apps that share skills with your React web teams.
Desktop application development :: Windows, macOS and Linux tools, including offline-first use.
SaaS product development :: Multi-tenant products with onboarding, billing and observability.
MVP development :: A focused first release to test an idea with real users.
ERP development :: Modular resource planning covering finance, inventory and operations.
CRM development :: Sales, service and relationship tools that match your pipeline.
E-commerce development :: Storefronts, checkout and order management.
API development and integration :: Documented, versioned APIs and reliable third-party connections.
Microservices architecture :: Independently deployable services with clear ownership and contracts.
Legacy application modernization :: Incremental re-platforming that keeps the business running.
Progressive web applications :: Installable web apps with offline support.
Low-code and no-code development :: Rapid internal tools with governance on an appropriate platform.`),
 related: ["quality-engineering", "cloud-devops", "ui-ux-design"] },

{ slug: "quality-engineering", code: "C", title: "Software Testing & Quality Engineering", short: "Quality Engineering", icon: "ShieldCheck",
 summary: "Manual, automated, performance and AI testing that makes releases predictable.",
 overview: "Quality is engineered across the lifecycle: risk-based test strategy, automation where it pays back, performance and security checks in the pipeline, and reporting that tells you whether to release.",
 capabilities: list("Test automation frameworks, API and performance testing, AI application testing, Dedicated QA teams"),
 challenges: pairs(`Release-week firefighting :: Regression is manual, late and incomplete.
Fragile automation :: Flaky scripts are ignored, so failures lose their meaning.
New AI risks :: Non-deterministic outputs cannot be verified by exact-match assertions.`),
 stack: list("Selenium, Playwright, Cypress, Appium, Postman, REST Assured, JMeter, k6, TestNG, Azure DevOps"),
 benefits: pairs(`Earlier feedback :: Defects surface in the pull request, not in production.
Clear release signal :: Dashboards tie coverage and failures to business risk.
Sustainable automation :: Frameworks your team can read, extend and trust.`),
 useCases: pairs(`Banking :: Regression and integration suites around payment journeys.
E-commerce :: Load testing ahead of seasonal peaks.
Healthcare :: Accessibility and data-integrity testing for patient portals.`),
 faqs: pairs(`Should everything be automated? :: No. Stable, high-value, frequently run checks are good candidates; exploratory and usability testing still need people.
Which tool do you recommend? :: It depends on your stack and skills. Playwright is a strong default for modern web; Selenium and Appium remain important for broad platform coverage.
Can you work alongside our developers? :: Yes. Embedded or dedicated QA engineers follow your sprint cadence and tooling.`),
 subs: subs(`Manual testing :: Structured and exploratory testing by experienced engineers.
Automation testing :: Reliable automated checks integrated with your pipeline.
Functional testing :: Verify features against requirements and acceptance criteria.
Regression testing :: Confirm that changes have not broken existing behaviour.
Smoke and sanity testing :: Fast build verification before deeper testing.
API testing :: Contract, functional and negative testing of services.
Web application testing :: Coverage across journeys, browsers and devices.
Mobile application testing :: Functional, interruption and network-condition testing.
Android and iOS testing :: Platform-specific behaviour on real devices and emulators.
Performance testing :: Measure response time and resource use under expected demand.
Load testing :: Validate behaviour at target concurrency.
Stress testing :: Find breaking points and confirm graceful recovery.
Scalability testing :: Understand how capacity changes as infrastructure grows.
Security testing :: Authorised checks for common application weaknesses.
Accessibility testing :: Assess against WCAG 2.2 with assistive technologies.
Compatibility testing :: Verify across operating systems, devices and versions.
Cross-browser testing :: Consistent behaviour across major browser engines.
Database testing :: Integrity, migration and query-performance checks.
Integration testing :: Verify data and control flow between components.
End-to-end testing :: Exercise complete business journeys.
User acceptance testing :: Prepare scenarios and support business sign-off.
AI application testing :: Evaluate accuracy, safety, robustness and drift in AI features.
Test automation framework development :: Maintainable frameworks with reporting and data management.
Continuous testing :: Quality gates running on every change.
QA consulting :: Assess maturity and define a pragmatic test strategy.
Dedicated QA teams :: A standing team aligned to your products.
Test management and reporting :: Traceability, metrics and release readiness.`),
 related: ["software-development", "cloud-devops", "cybersecurity"] },

{ slug: "cloud-devops", code: "D", title: "Cloud & DevOps", short: "Cloud & DevOps", icon: "CloudCog",
 summary: "Migration, automation and reliability engineering across AWS, Azure and Google Cloud.",
 overview: "We help you move to and run on the cloud with infrastructure defined as code, automated delivery pipelines, observable services and spending you can explain.",
 capabilities: list("Cloud migration, Kubernetes and serverless, CI/CD and Infrastructure as Code, SRE and cost optimisation"),
 challenges: pairs(`Manual deployments :: Releases depend on individuals and late nights.
Unexplained bills :: Cloud spend grows without clear ownership.
Unproven recovery :: Backups exist but restoration has never been rehearsed.`),
 stack: list("AWS, Microsoft Azure, Google Cloud, Docker, Kubernetes, Terraform, GitHub Actions, Azure DevOps, Prometheus, Grafana"),
 benefits: pairs(`Repeatable environments :: Infrastructure is versioned, reviewed and reproducible.
Faster, safer releases :: Automated pipelines with rollback.
Operational clarity :: Service levels, alerts and runbooks that teams use.`),
 useCases: pairs(`SaaS :: Multi-region platforms with automated scaling.
Manufacturing :: Hybrid connectivity between plants and cloud analytics.
Media :: Elastic delivery for unpredictable traffic.`),
 faqs: pairs(`Which cloud provider should we choose? :: It depends on existing licences, skills, data residency and required services. We compare these before recommending.
Is a full migration necessary? :: No. Hybrid architectures are often the sensible long-term choice.
How is downtime managed during migration? :: Through phased cut-overs, parallel running and tested rollback plans.`),
 subs: subs(`Cloud consulting :: Strategy, landing-zone design and migration planning.
AWS solutions :: Architecture and delivery on Amazon Web Services.
Microsoft Azure solutions :: Build and operate on Azure, integrated with Microsoft estates.
Google Cloud solutions :: Data, AI and application platforms on Google Cloud.
Cloud migration :: Assess, sequence and move workloads with minimal disruption.
Cloud-native development :: Services designed for elasticity and resilience.
DevOps consulting :: Improve flow from commit to production.
CI/CD pipeline implementation :: Automated build, test, security scan and release.
Infrastructure as Code :: Terraform and native templates under version control.
Docker and Kubernetes :: Containerisation and cluster operations.
Serverless architecture :: Event-driven services with no servers to manage.
Cloud monitoring :: Metrics, logs, traces and actionable alerts.
Site reliability engineering :: Service-level objectives and incident practice.
Cloud cost optimization :: Right-sizing, commitments and accountability.
Backup and disaster recovery :: Recovery objectives defined and rehearsed.
Hybrid cloud solutions :: Consistent operations across on-premises and cloud.
Managed cloud services :: Ongoing operation, patching and improvement.`),
 related: ["software-development", "cybersecurity", "it-consulting"] },

{ slug: "data-engineering", code: "E", title: "Data Engineering & Analytics", short: "Data & Analytics", icon: "ChartNoAxesCombined",
 summary: "Trustworthy pipelines, warehouses and dashboards that turn data into decisions.",
 overview: "We build the plumbing and the presentation: governed pipelines, modelled warehouses and reports people actually open, providing a sound base for analytics and AI.",
 capabilities: list("Pipelines and warehousing, Business intelligence, Real-time analytics, Data governance"),
 challenges: pairs(`Conflicting numbers :: Each team reports a different answer to the same question.
Manual reporting :: Analysts spend days assembling spreadsheets.
Unready data :: AI initiatives stall on missing, duplicated or undocumented data.`),
 stack: list("SQL, Python, Apache Spark, Kafka, dbt, Airflow, Snowflake, BigQuery, PostgreSQL, Power BI, Tableau"),
 benefits: pairs(`One definition of truth :: Shared metrics with documented lineage.
Timely insight :: Refreshes measured in minutes where the business needs it.
AI readiness :: Clean, governed, accessible data.`),
 useCases: pairs(`Retail :: Sales and inventory analytics.
Energy :: Meter and sensor data processing.
Insurance :: Claims trend and portfolio reporting.`),
 faqs: pairs(`Warehouse or lakehouse? :: It depends on data types, volumes and skills; we recommend the simplest design that meets them.
Power BI or Tableau? :: Both are capable. Existing licensing and user habits usually decide it.
How do you protect sensitive data? :: Classification, masking, role-based access and audit logging.`),
 subs: subs(`Data engineering :: Reliable ingestion and transformation pipelines.
Data analytics :: Answer business questions with sound analysis.
Business intelligence :: Self-service reporting on governed models.
Power BI development :: Semantic models and interactive reports.
Tableau development :: Visual analytics and published dashboards.
Data visualization :: Clear, accurate graphics for decision makers.
Big data solutions :: Distributed processing for large or fast datasets.
Data warehousing :: Dimensional models built for performance and trust.
ETL and ELT development :: Tested, observable data movement.
Data migration :: Profiling, mapping, reconciliation and cut-over.
Data governance :: Ownership, quality rules and cataloguing.
Real-time analytics :: Stream processing for live operational views.
Data science :: Statistical and machine-learning investigation.
Predictive modelling :: Models that estimate what is likely next.
Database management :: Design, tuning, backup and administration.
Data annotation and labelling :: Quality-controlled training and evaluation data.`),
 related: ["artificial-intelligence", "cloud-devops", "digital-transformation"] },

{ slug: "cybersecurity", code: "F", title: "Cybersecurity", short: "Cybersecurity", icon: "LockKeyhole",
 summary: "Security designed into software, cloud and operations, with authorised testing to verify it.",
 overview: "We help teams understand their exposure and reduce it: secure design, authorised assessment, hardened cloud and identity, and monitoring with a response plan.",
 capabilities: list("Application and API security, Authorised testing, Cloud and identity security, Compliance readiness"),
 challenges: pairs(`Late security reviews :: Findings arrive when fixes are expensive.
Excess access :: Permissions accumulate and are rarely removed.
Customer assurance :: Buyers ask for evidence that is not yet organised.`),
 stack: list("OWASP ASVS, OWASP ZAP, Burp Suite, Trivy, SonarQube, Microsoft Entra ID, AWS IAM, SIEM platforms"),
 benefits: pairs(`Prioritised risk :: Findings ranked by impact with practical remediation.
Secure by default :: Guardrails in pipelines and platforms.
Audit preparation :: Policies and evidence organised for assessment.`),
 useCases: pairs(`Financial services :: API assessment before partner integrations.
SaaS :: Readiness work for customer security reviews.
Public sector :: Identity and access modernisation.`),
 faqs: pairs(`Do you test without permission? :: Never. Assessment and penetration testing require written authorisation and an agreed scope.
Do you certify compliance? :: No. We help you prepare; certification comes from accredited bodies.
How often should we test? :: After significant change and on a regular cycle suited to your risk.`),
 subs: subs(`Cybersecurity consulting :: Assess posture and set a prioritised roadmap.
Application security :: Threat modelling, code review and remediation.
Authorized vulnerability assessment :: Scoped, permitted identification of weaknesses.
Authorized penetration testing :: Controlled exploitation under written authorisation.
API security assessment :: Authorisation, input and abuse-case testing of APIs.
Cloud security :: Configuration review and hardening.
Network security :: Segmentation, access paths and monitoring.
Identity and access management :: Single sign-on, MFA and least privilege.
Secure software development :: Security practices built into the lifecycle.
Security monitoring :: Log collection, detection and response playbooks.
Security compliance readiness :: Gap analysis against frameworks you must meet.
Data protection and privacy solutions :: Data mapping, minimisation, encryption and consent.`),
 related: ["cloud-devops", "quality-engineering", "it-consulting"] },

{ slug: "digital-transformation", code: "G", title: "Digital Transformation", short: "Digital Transformation", icon: "Workflow",
 summary: "Modern processes, connected systems and automation that people adopt.",
 overview: "Transformation succeeds when process, technology and people move together. We map how work flows today, redesign it and deliver change in stages with measurable outcomes.",
 capabilities: list("Process redesign, Workflow and robotic automation, System integration, Customer experience"),
 challenges: pairs(`Paper and inbox processes :: Status is invisible and approvals stall.
Tool sprawl :: Overlapping systems create duplicate effort.
Low adoption :: New software changes nothing if the process stays the same.`),
 stack: list("Power Automate, UiPath, n8n, Camunda, REST and event APIs, Microsoft 365, Salesforce"),
 benefits: pairs(`Visible work :: Every request has an owner and a status.
Less re-keying :: Integrated systems share data once.
Staged value :: Improvements land in weeks and build on each other.`),
 useCases: pairs(`Government :: Online applications replacing counter visits.
Manufacturing :: Digital quality and maintenance records.
Real estate :: Lead-to-lease workflow automation.`),
 faqs: pairs(`Where should we start? :: With a high-volume, well-understood process whose improvement can be measured.
RPA or API integration? :: APIs are sturdier; RPA is useful where systems offer no interface.
How do you handle change management? :: Involve users early, train by role and measure adoption.`),
 subs: subs(`Digital strategy consulting :: A roadmap linking technology investment to business goals.
Business process modernization :: Redesign processes before automating them.
Enterprise digital transformation :: Coordinate change across functions and platforms.
Workflow automation :: Route, approve and track work automatically.
Robotic process automation :: Automate repetitive interface-based tasks.
Intelligent process automation :: Add document understanding and decisions to automation.
Legacy system modernization :: Retire or re-platform ageing systems safely.
Paperless office solutions :: Digital capture, signing and records.
Customer experience transformation :: Consistent journeys across channels.
Enterprise system integration :: Connect ERP, CRM, HR and custom systems.`),
 related: ["artificial-intelligence", "software-development", "it-consulting"] },

{ slug: "ui-ux-design", code: "H", title: "UI/UX & Product Design", short: "UI/UX & Product Design", icon: "PenTool",
 summary: "Research-led, accessible interfaces and design systems that scale.",
 overview: "We learn what users are trying to do, prototype quickly, test with real people and hand engineering a system of components rather than a stack of static screens.",
 capabilities: list("UX research, Prototyping, Design systems, Accessibility"),
 challenges: pairs(`Guesswork :: Features ship without evidence that users need them.
Inconsistency :: Each screen invents its own patterns.
Exclusion :: Interfaces fail keyboard and screen-reader users.`),
 stack: list("Figma, FigJam, Storybook, Design tokens, WCAG 2.2, Maze"),
 benefits: pairs(`Fewer reworks :: Problems found in prototypes cost little to fix.
Faster delivery :: Reusable components shorten build time.
Inclusive products :: Accessibility considered from the first sketch.`),
 useCases: pairs(`Insurance :: Simpler claim submission journeys.
Telecom :: Self-service account redesign.
SaaS :: Design system across product modules.`),
 faqs: pairs(`How many users do you test with? :: Small rounds, often around five per user group, repeated as the design evolves.
Can you design for our existing brand? :: Yes. We extend your guidelines into a digital system.
Do you hand over source files? :: Yes, with tokens and component documentation.`),
 subs: subs(`UI/UX design :: Interfaces that are clear, efficient and on brand.
Product design :: Shape the problem, the solution and the roadmap.
UX research :: Interviews, observation and analysis.
Wireframing :: Structure and flow before visual detail.
Interactive prototyping :: Clickable models to validate ideas.
Design system development :: Tokens, components and usage rules.
Web design :: Distinctive, performant websites.
Mobile application design :: Touch-first patterns for each platform.
Dashboard design :: Dense information made scannable.
Accessibility design :: Design to WCAG 2.2 AA.
Branding and visual identity :: Logo, colour, type and voice.
Usability testing :: Observe users and prioritise fixes.`),
 related: ["software-development", "digital-marketing", "quality-engineering"] },

{ slug: "it-consulting", code: "I", title: "IT Consulting & Managed Services", short: "Consulting & Managed", icon: "Handshake",
 summary: "Architecture advice, dedicated teams and dependable day-to-day support.",
 overview: "From a second opinion on architecture to running applications around agreed service levels, we add capacity and judgement where your organisation needs it.",
 capabilities: list("Architecture and strategy, Application maintenance, Dedicated and offshore teams, Managed IT"),
 challenges: pairs(`Stretched teams :: Support work crowds out improvement.
Skill gaps :: Specialist expertise is needed for months, not forever.
Key-person risk :: Critical knowledge sits with one individual.`),
 stack: list("Jira, Azure DevOps, ServiceNow, Confluence, Microsoft 365, Monitoring platforms"),
 benefits: pairs(`Flexible capacity :: Scale the team as the roadmap changes.
Defined service :: Response targets and reporting agreed up front.
Documented knowledge :: Runbooks that survive staff changes.`),
 useCases: pairs(`SME :: Outsourced IT function.
Enterprise :: Application support for a portfolio.
Startup :: Fractional architecture guidance.`),
 faqs: pairs(`What support hours are available? :: Coverage windows and response targets are agreed per engagement.
How is offshore collaboration managed? :: Overlapping hours, shared tooling and a named delivery lead.
Can staff augmentation start small? :: Yes, with a single role if that is what is needed.`),
 subs: subs(`IT strategy consulting :: Align technology portfolio and budget with goals.
Technology consulting :: Independent evaluation of options and vendors.
Software architecture consulting :: Review and design for scale and change.
Business analysis :: Clarify requirements and outcomes.
Agile and Scrum consulting :: Improve how teams plan and deliver.
IT infrastructure management :: Operate servers, networks and end-user platforms.
Technical support :: Triage and resolve incidents.
Application maintenance :: Fixes, upgrades and small enhancements.
Remote IT support :: Secure remote assistance for distributed staff.
Managed IT services :: Ongoing responsibility for agreed services.
Technology modernization :: Replace ageing components on a planned path.
Dedicated development teams :: A stable team working only for you.
IT staff augmentation :: Individual specialists inside your team.
Offshore development services :: Remote delivery with structured governance.`),
 related: ["cloud-devops", "software-development", "cybersecurity"] },

{ slug: "iot-emerging-tech", code: "J", title: "IoT & Emerging Technologies", short: "IoT & Emerging Tech", icon: "Cpu",
 summary: "Connected devices, edge computing, digital twins and immersive experiences.",
 overview: "We link the physical and digital: device connectivity, edge processing and platforms that turn signals into action, with a clear-eyed view of where newer technology earns its place.",
 capabilities: list("IoT platforms, Edge computing, Digital twins, AR and VR"),
 challenges: pairs(`Blind spots :: Asset condition is known only after failure.
Unreliable connectivity :: Sites cannot depend on the cloud for every decision.
Pilot traps :: Proofs of concept lack a route to fleet scale.`),
 stack: list("MQTT, AWS IoT, Azure IoT Hub, Embedded C, Rust, Unity, WebXR, Ethereum, Hyperledger"),
 benefits: pairs(`Live visibility :: Condition and location in one view.
Local resilience :: Edge logic keeps working offline.
Secure fleets :: Device identity and signed updates.`),
 useCases: pairs(`Manufacturing :: Equipment monitoring.
Utilities :: Remote metering and alerts.
Training :: AR-guided procedures.`),
 faqs: pairs(`Can you work with our existing hardware? :: Usually, if it exposes a supported protocol; we assess this first.
When is blockchain appropriate? :: When multiple parties need a shared record without a single trusted operator. Otherwise a database is better.
How are devices secured? :: Unique identity, encrypted transport and managed updates.`),
 subs: subs(`IoT application development :: Apps and services for connected products.
Industrial IoT :: Plant and equipment data capture and analysis.
Smart monitoring systems :: Thresholds, alerts and trend views.
Connected device platforms :: Provisioning, telemetry and fleet updates.
Edge computing :: Process data close to where it is produced.
Blockchain development :: Smart contracts and permissioned ledgers.
Digital twins :: Virtual models synchronised with physical assets.
AR and VR solutions :: Immersive training and visualisation.
Intelligent embedded systems :: Firmware with on-device inference.`),
 related: ["artificial-intelligence", "data-engineering", "cloud-devops"] },

{ slug: "digital-marketing", code: "K", title: "Digital Marketing & Web Solutions", short: "Marketing & Web", icon: "Megaphone",
 summary: "Findable, fast websites with analytics and customer engagement that connects to CRM.",
 overview: "We combine engineering with marketing: technically sound sites, measurable journeys and automation that respects customer consent.",
 capabilities: list("Technical SEO, Web performance, Marketing automation, WhatsApp Business integration"),
 challenges: pairs(`Invisible content :: Search engines cannot crawl or understand pages.
Slow sites :: Visitors leave before content appears.
Lost leads :: Enquiries are not captured or followed up.`),
 stack: list("Next.js, WordPress, Headless CMS, Google Analytics, Search Console, HubSpot, WhatsApp Business API"),
 benefits: pairs(`Better discoverability :: Clean structure, metadata and performance.
Measurable journeys :: Know which pages lead to enquiries.
Timely follow-up :: Leads reach the right person automatically.`),
 useCases: pairs(`Retail :: Store optimisation and order notifications.
Education :: Admissions enquiry automation.
Travel :: Booking updates over messaging.`),
 faqs: pairs(`Do you guarantee search rankings? :: No. Nobody can; we improve the technical and content factors within our control.
Is WhatsApp messaging restricted? :: Yes. It requires opt-in and follows Meta's Business policies and templates.
Which CMS do you recommend? :: One your editors will find comfortable; we compare options against your needs.`),
 subs: subs(`Search engine optimization :: Content and structure that answer real searches.
Technical SEO :: Crawlability, indexing and structured data.
Website optimization :: Speed, usability and conversion improvements.
E-commerce solutions :: Online selling with payments and fulfilment.
Marketing automation :: Consent-based nurture and lifecycle messaging.
CRM integration :: Sync enquiries and activity into your CRM.
Web analytics :: Privacy-aware measurement and reporting.
Content management systems :: Editor-friendly publishing platforms.
WhatsApp Business API integration :: Opt-in notifications and conversations.
Customer engagement automation :: Timely, relevant follow-up across channels.`),
 related: ["ui-ux-design", "software-development", "data-engineering"] },
];

/* A subservice named like its practice gets its own address. */
for (const c of categories) for (const s of c.subs) if (categories.some((x) => x.slug === s.slug)) s.slug += "-services";

export const allSubs = categories.flatMap((c) => c.subs.map((s) => ({ ...s, category: c })));
export const findCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const findSub = (slug: string) => allSubs.find((s) => s.slug === slug);
