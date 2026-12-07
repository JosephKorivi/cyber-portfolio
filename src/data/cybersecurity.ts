export interface CyberTopic {
  title: string;
  description: string;
  icon: 'terminal' | 'network' | 'wifi' | 'kali' | 'shield' | 'lock' | 'router' | 'fileSearch';
  status: 'completed' | 'in-progress' | 'planned';
}

export interface CyberCaseStudy {
  title: string;
  objective: string;
  scope: string;
  tools: string[];
  methodology: string[];
  evidence?: string;
  findings: string;
  severity?: 'low' | 'medium' | 'high' | 'critical' | 'info';
  remediation: string;
  lessons: string;
  reportUrl?: string;
  status: 'completed' | 'in-progress' | 'planned';
}

export const cyberTopics: CyberTopic[] = [
  {
    title: 'Web Application Security Testing',
    description:
      'Using Burp Suite on intentionally vulnerable applications to understand how common web flaws are found, exploited, and fixed.',
    icon: 'shield',
    status: 'in-progress',
  },
  {
    title: 'Nmap Scanning & Enumeration',
    description:
      'Host, port, and service discovery against systems in authorized lab environments.',
    icon: 'fileSearch',
    status: 'in-progress',
  },
  {
    title: 'Wireshark Packet Analysis',
    description:
      'Capturing and analyzing network traffic, identifying protocols, inspecting packets, and understanding communication flows.',
    icon: 'wifi',
    status: 'in-progress',
  },
  {
    title: 'Online Security Labs',
    description:
      'Hands-on rooms, machines, and labs on TryHackMe, Hack The Box, and PortSwigger Web Security Academy.',
    icon: 'lock',
    status: 'in-progress',
  },
  {
    title: 'Linux & Kali Lab',
    description:
      'Linux command line, permissions, processes, and shell scripting, plus Kali Linux lab setup in virtual machines.',
    icon: 'terminal',
    status: 'in-progress',
  },
  {
    title: 'OSINT & Reconnaissance',
    description:
      'Public reconnaissance and technology fingerprinting with tools such as Maltego and Wappalyzer.',
    icon: 'kali',
    status: 'in-progress',
  },
  {
    title: 'Networking & Packet Tracer',
    description:
      'TCP/IP, the OSI model, subnetting, and simulated router and switch topologies in Cisco Packet Tracer.',
    icon: 'router',
    status: 'in-progress',
  },
  {
    title: 'Security Monitoring & Detection',
    description:
      'Working with Wazuh, Sysmon, and Snort 3 for endpoint logging, network intrusion detection, and alert review.',
    icon: 'network',
    status: 'in-progress',
  },
];

export const cyberCaseStudies: CyberCaseStudy[] = [
  {
    title: 'Network Topology Simulation in Cisco Packet Tracer',
    objective:
      'Design and simulate a multi-segment network topology to practice routing, switching, and connectivity testing.',
    scope:
      'Authorized lab environment using Cisco Packet Tracer. No real systems or networks involved.',
    tools: ['Cisco Packet Tracer', 'Networking fundamentals'],
    methodology: [
      'Designed a network topology with multiple subnets and interconnected routers',
      'Configured router interfaces and routing protocols',
      'Tested end-to-end connectivity using ping and traceroute equivalents',
      'Documented the configuration and observed behavior',
    ],
    // TODO: Add evidence: screenshots of the topology and connectivity tests
    findings:
      'Successfully established connectivity across simulated network segments and verified routing behavior.',
    severity: 'info',
    remediation: 'N/A — this was a learning exercise with no real vulnerabilities to remediate.',
    lessons:
      'Gained practical understanding of routing configuration, subnet design, and connectivity troubleshooting.',
    status: 'completed',
  },
  // TODO: Add additional case studies as hands-on work is completed
];
