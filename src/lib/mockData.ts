import { WidgetData } from "../types";

export const initialMockData: WidgetData = {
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
      "title": "Azure SQL Database",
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
};
