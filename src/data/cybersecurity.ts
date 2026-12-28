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
  remediation?: string;
  lessons?: string;
  reportUrl?: string;
  status: 'completed' | 'in-progress' | 'planned';
}

export const cyberTopics: CyberTopic[] = [
  {
    title: 'Web Application Security Testing',
    description:
      'Burp Suite on PortSwigger Web Security Academy: all Apprentice labs across seven vulnerability categories, plus additional Practitioner labs.',
    icon: 'shield',
    status: 'completed',
  },
  {
    title: 'Nmap Scanning & Enumeration',
    description:
      'Host discovery, port scanning, and service enumeration against Metasploitable in a controlled lab.',
    icon: 'fileSearch',
    status: 'completed',
  },
  {
    title: 'Wireshark Packet Analysis',
    description:
      'Capturing and analyzing TCP/IP, DNS, HTTP/HTTPS, and ICMP traffic, and using packets to verify what detection tools report.',
    icon: 'wifi',
    status: 'completed',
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
    status: 'completed',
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
      'Snort 3 network detection, Wazuh SIEM, and Sysmon endpoint telemetry in a multi-VM SOC lab, with alert investigation.',
    icon: 'network',
    status: 'completed',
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
  {
    title: 'Network Reconnaissance & Traffic Analysis Lab',
    objective:
      'Practice host discovery, port scanning, and service enumeration, and understand the traffic these scans produce.',
    scope:
      'Controlled lab environment with Kali Linux and an intentionally vulnerable Metasploitable target. No real systems or networks involved.',
    tools: ['Nmap', 'Wireshark', 'Kali Linux', 'Metasploitable'],
    methodology: [
      'Performed host discovery, port scanning, and service enumeration with Nmap',
      'Captured the traffic with Wireshark',
      'Analyzed TCP/IP communication and DNS, HTTP/HTTPS, and ICMP traffic at packet level',
      'Reviewed the exposed services for potential network security weaknesses',
    ],
    findings:
      'Identified exposed services on the lab target and examined the weaknesses they could represent.',
    severity: 'info',
    status: 'completed',
  },
  {
    title: 'Web Application Security Testing on PortSwigger Web Security Academy',
    objective:
      'Learn how common web vulnerabilities are found and exploited, so they can be recognized and prevented.',
    scope:
      'PortSwigger Web Security Academy labs, which are intentionally vulnerable and provided for practice.',
    tools: ['Burp Suite', 'Kali Linux', 'PortSwigger Web Security Academy'],
    methodology: [
      'Intercepted and modified HTTP requests and responses with Burp Proxy',
      'Validated findings with Repeater and request-based testing with Intruder',
      'Used Burp Scanner and extensions for discovery and testing automation',
      'Identified and tested SQL injection, authentication weaknesses, and access control flaws',
      'Documented the testing methodology and findings',
    ],
    findings:
      'Completed all Apprentice-level labs across the seven vulnerability categories, plus additional Practitioner-level labs.',
    severity: 'info',
    status: 'completed',
  },
];
