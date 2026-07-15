import { WidgetData } from "../types";

export const PRESETS: Record<string, WidgetData> = {
  azure: {
    title: "Learning Recommendations",
    category: "DATA & ANALYTICS",
    subtitle: "NatWest CLA Knowledge Assistant",
    results: [
      {
        id: "1",
        title: "Azure Architecture",
        category: "Channel",
        provider: "Percipio",
        description: "Azure is Microsoft's cloud platform driving the networks of many organizations. Explore Azure, its applications, and features.",
        url: "https://percipio.com/azure-architecture",
        duration: "45 mins",
        difficulty: "Beginner",
        pathwaySteps: [
          { title: "Introduction to Azure Global Infrastructure", duration: "10 mins", description: "Learn about regions, availability zones, and core cloud vocabulary." },
          { title: "Azure Compute & Virtual Networking Scenarios", duration: "20 mins", description: "Design a basic virtual machine network and setup subnets." },
          { title: "Governance, Policies, & Subscription Models", duration: "15 mins", description: "Understand corporate cloud governance and spending thresholds." }
        ]
      },
      {
        id: "2",
        title: "Connect Azure assets to Microsoft Defender for Cloud",
        category: "Linked Content",
        provider: "Percipio • 35",
        description: "Secure your cloud resources. Learn to monitor the security posture of your virtual machines, networks, databases, and apps to defend them in real-time.",
        url: "https://percipio.com/defender-for-cloud",
        duration: "35 mins",
        difficulty: "Intermediate",
        pathwaySteps: [
          { title: "Setup Defender for Cloud Workspace", duration: "10 mins", description: "Enable security agents and map Azure subscriptions." },
          { title: "Evaluating Security Recommendations", duration: "15 mins", description: "Analyze the security score and fix critical vulnerability flags." },
          { title: "Setting up Real-Time Alerts & Triggers", duration: "10 mins", description: "Connect notifications to Slack, Teams, or corporate SOC systems." }
        ]
      },
      {
        id: "3",
        title: "Azure Development",
        category: "Channel",
        provider: "Percipio",
        description: "Explore advanced development paradigms. Design App Services, serverless functions, secure application secrets with KeyVault, and deploy robust APIs.",
        url: "https://percipio.com/azure-development",
        duration: "1 hour",
        difficulty: "Intermediate",
        pathwaySteps: [
          { title: "Azure App Services & Managed Identities", duration: "20 mins", description: "Deploy an API that authenticates securely without hardcoded secrets." },
          { title: "Serverless Computing with Azure Functions", duration: "20 mins", description: "Write trigger-based lightweight scripts that scale to zero." },
          { title: "Vite and React Deployment on Azure Static Web Apps", duration: "20 mins", description: "Configure automated GitHub Action workflows for direct hosting." }
        ]
      },
      {
        id: "4",
        title: "Azure Infrastructure",
        category: "Channel",
        provider: "Percipio",
        description: "Explore the physical and virtual layouts of global networks. Configure high-availability clusters, multi-region failovers, and direct express routes.",
        url: "https://percipio.com/azure-infra",
        duration: "50 mins",
        difficulty: "Advanced",
        pathwaySteps: [
          { title: "Virtual Network Peering & Gateways", duration: "15 mins", description: "Bridge multiple global secure zones cleanly without public routing." },
          { title: "Configuring Load Balancers & Traffic Managers", duration: "20 mins", description: "Distribute customer traffic dynamically to minimize latencies." },
          { title: "Automating Infrastructure with Bicep & Terraform", duration: "15 mins", description: "Declare entire architectures inside clean, version-controlled repository files." }
        ]
      },
      {
        id: "5",
        title: "Azure SQL Database",
        category: "Course",
        provider: "Percipio • 38",
        description: "Explore the enterprise cloud database service for developers. Deep dive into elastic database pools, geo-replication, automated backups, and scaling compute.",
        url: "https://percipio.com/azure-sql",
        duration: "38 mins",
        difficulty: "Beginner",
        pathwaySteps: [
          { title: "Provisioning a Serverless SQL Instance", duration: "10 mins", description: "Setup basic database credentials and active firewall rules." },
          { title: "Understanding Pricing Models & Elastic Pools", duration: "15 mins", description: "Optimize database costs by sharing compute reserves across dynamic apps." },
          { title: "Configuring Point-in-Time Backups & Restore", duration: "13 mins", description: "Verify safety policies and practice rolling back data corruption mishaps." }
        ]
      }
    ]
  },
  leadership: {
    title: "NatWest Leadership Academy",
    category: "MANAGEMENT & CULTURE",
    subtitle: "Empowering Active Colleagues",
    results: [
      {
        id: "lead-1",
        title: "The Craft of Active Listening",
        category: "Course",
        provider: "NatWest Academy • 25m",
        description: "Enhance team trust. Learn techniques to fully receive, interpret, verify, and validate feedback without premature judgment or distraction.",
        url: "https://internal.natwest.net/academy/listening",
        duration: "25 mins",
        difficulty: "Beginner",
        pathwaySteps: [
          { title: "Recognizing Listening Barriers", duration: "5 mins", description: "Understand internal biases, micro-distractions, and mental filters." },
          { title: "The Art of Conversational Reflection", duration: "10 mins", description: "Learn how to paraphrase and summarize what team members share." },
          { title: "Non-Verbal & Emotional Attunement", duration: "10 mins", description: "Pick up on subtle body language cues and tone registers in reviews." }
        ]
      },
      {
        id: "lead-2",
        title: "Fostering Psychologically Safe Environments",
        category: "Linked Content",
        provider: "NatWest Academy • 40m",
        description: "Build an open workplace where colleagues feel secure taking smart risks, speaking up about issues, and proposing creative solutions.",
        url: "https://internal.natwest.net/academy/safety",
        duration: "40 mins",
        difficulty: "Intermediate",
        pathwaySteps: [
          { title: "Measuring Psychological Safety", duration: "10 mins", description: "Understand diagnostic indicators of high vs. low team safety." },
          { title: "Responding Constructively to Failures", duration: "15 mins", description: "Shift from blaming to post-mortems focused on continuous improvements." },
          { title: "Structuring Equal Speaking Outlets", duration: "15 mins", description: "Facilitate round-tables where quiet voices get dedicated attention." }
        ]
      },
      {
        id: "lead-3",
        title: "Inclusive Decision Making Frameworks",
        category: "Article",
        provider: "NatWest Academy • 15m",
        description: "Avoid echo-chambers. Leverage collaborative matrix protocols to capture a rich diversity of input and align team outcomes with brand values.",
        url: "https://internal.natwest.net/academy/inclusive-decisions",
        duration: "15 mins",
        difficulty: "Advanced",
        pathwaySteps: [
          { title: "The Danger of Groupthink", duration: "5 mins", description: "Learn why cohesive teams sometimes adopt dangerous, unchallenged ideas." },
          { title: "Using the Six Thinking Hats Method", duration: "5 mins", description: "Deconstruct problems from emotional, creative, logical, and risk perspectives." },
          { title: "Consensus vs. Consent Protocols", duration: "5 mins", description: "Differentiate between absolute agreement and the 'safe to try' standard." }
        ]
      }
    ]
  },
  cybersecurity: {
    title: "Information Security Shield",
    category: "COMPLIANCE & RISK",
    subtitle: "Protecting Customer Data Always",
    results: [
      {
        id: "cyber-1",
        title: "Phishing Prevention & Incident Reporting",
        category: "Video",
        provider: "NatWest InfoSec Hub",
        description: "Be our primary wall of defense. Learn to immediately recognize sophisticated social engineering vectors and reporting steps.",
        url: "https://internal.natwest.net/security/phishing",
        duration: "12 mins",
        difficulty: "Beginner",
        pathwaySteps: [
          { title: "Spotting Suspicious Urgencies", duration: "3 mins", description: "Analyze messages requesting immediate login or file downloads." },
          { title: "Inspecting Sender Domain Headers", duration: "4 mins", description: "Look for clever sub-domain typos or mismatched certificates." },
          { title: "Clicking the Phish-Alarm Button", duration: "5 mins", description: "Understand how to safely report to the SOC team for network shielding." }
        ]
      },
      {
        id: "cyber-2",
        title: "GDPR and Secure Information Sharing",
        category: "Course",
        provider: "NatWest Compliance • 30m",
        description: "Keep customer profiles guarded. Learn optimal methods to encrypt documents, apply secure access filters, and handle personally identifiable information.",
        url: "https://internal.natwest.net/compliance/gdpr",
        duration: "30 mins",
        difficulty: "Beginner",
        pathwaySteps: [
          { title: "Defining Personally Identifiable Information (PII)", duration: "10 mins", description: "Understand what data types require high-level clearance under EU/UK law." },
          { title: "Encrypted Mail & OneDrive Link Filters", duration: "10 mins", description: "Share sensitive records without exposing them to public download hooks." },
          { title: "Retention Schedules & Secure Cleanups", duration: "10 mins", description: "Practice removing client records cleanly when data lifespan criteria expire." }
        ]
      },
      {
        id: "cyber-3",
        title: "Securing Your Remote Home Workspace",
        category: "Channel",
        provider: "NatWest InfoSec Hub",
        description: "Set up secure home routers, configure multi-factor credentials, handle smart devices, and protect physical workspaces from onlookers.",
        url: "https://internal.natwest.net/security/remote",
        duration: "20 mins",
        difficulty: "Intermediate",
        pathwaySteps: [
          { title: "Hardening Home Network Routers", duration: "5 mins", description: "Change default administrator keys and activate WPA3 security protocols." },
          { title: "MFA Token Integrity Protocols", duration: "7 mins", description: "Understand why you must never share or approve push alerts you didn't trigger." },
          { title: "Screen Visual Shields & Clean Desks", duration: "8 mins", description: "Verify third parties or home visitors cannot glance at customer financial graphs." }
        ]
      }
    ]
  }
};
