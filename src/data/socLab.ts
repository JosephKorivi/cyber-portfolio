// Content for the Snort 3 + Wazuh lab case study. Only record work that was actually done.

export interface Evidence {
  /** Path under /public, e.g. '/projects/snort-wazuh-lab/icmp-alert.png' */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Investigation {
  title: string;
  objective: string;
  dataSource: string;
  methodology: string[];
  securityRelevance: string;
  /** Leave unset until you have a real screenshot. */
  evidence?: Evidence;
  /** An example screenshot that is NOT from this lab. Always shown with that label. */
  reference?: Evidence;
  /** What to capture, shown while there is no screenshot. */
  evidenceNeeded: string;
  /** Leave unset until written up. Do not add results you did not see. */
  observations?: string;
}

export interface DocumentationItem {
  title: string;
  description: string;
  /** Add only when the document actually exists. */
  url?: string;
}

export const socLab = {
  path: '/projects/snort-wazuh-soc-lab',
  title: 'Network Threat Detection and Security Monitoring using Snort 3 and Wazuh',
  categories: ['Security Operations Center (SOC)', 'Blue Team', 'Network Security Monitoring'],
  summary:
    'A virtualized security monitoring lab combining network intrusion detection, SIEM monitoring, endpoint telemetry, and packet analysis.',
};

export const overview = {
  introduction: [
    'I designed and built a virtualized security monitoring lab to understand how security teams watch network traffic, detect suspicious activity, investigate security events, and monitor systems from one place.',
    'Snort 3 inspects network traffic, Sysmon records what happens on a Windows endpoint, Wazuh brings both together, and Wireshark is used alongside them to look at the packets themselves.',
  ],
  problem:
    'A single data source gives a partial picture. Network detection can show that traffic looked suspicious but not what a host did with it, and endpoint logs can show host activity without the network context. Analysts need both, in a place where they can be searched and compared.',
  objectives: [
    'Build an isolated lab where test traffic can be generated safely',
    'Detect network activity with Snort 3 rules',
    'Collect Windows endpoint telemetry with Sysmon',
    'Centralize Snort alerts and endpoint events in Wazuh',
    'Practice investigating events and checking them against packet captures',
  ],
  relevance:
    'The workflow mirrors the core loop of SOC work: collect telemetry, detect, triage an alert, gather supporting evidence, and document the outcome.',
  role: 'I built and ran the lab myself.',
  responsibilities: [
    'Set up the virtual machines and lab networking in VMware Workstation',
    'Installed and configured Snort 3, including HOME_NET and EXTERNAL_NET',
    'Deployed Wazuh and connected the Windows 10 agent, Sysmon events, and Snort alerts',
    'Generated test traffic in the lab and reviewed the resulting events',
    'Inspected traffic in Wireshark during investigation',
  ],
};

export const machines = [
  {
    name: 'Kali Linux',
    role: 'Test source',
    description: 'Runs controlled attack simulation and security testing against lab machines only.',
  },
  {
    name: 'Metasploitable',
    role: 'Target',
    description: 'Intentionally vulnerable machine used as the target for lab exercises.',
  },
  {
    name: 'Ubuntu Linux',
    role: 'Network sensor',
    description: 'Hosts Snort 3, which inspects lab network traffic against detection rules.',
  },
  {
    name: 'Windows 10',
    role: 'Monitored endpoint',
    description: 'Runs Sysmon and a Wazuh agent so system activity reaches the SIEM.',
  },
  {
    name: 'Wazuh',
    role: 'SIEM',
    description: 'Receives Snort alerts and endpoint events for centralized review and analysis.',
  },
];

export const trafficWorkflow = [
  'Kali Linux sends test traffic to lab targets over the virtual network.',
  'Snort 3 on Ubuntu inspects the traffic and raises an alert when a rule matches.',
  'Snort alert output is ingested into Wazuh.',
  'On Windows 10, Sysmon logs system activity and the Wazuh agent forwards it.',
  'I review events in the Wazuh dashboard and use Wireshark separately to inspect packets.',
];

export const technologies = [
  { name: 'Snort 3', type: 'Network IDS', use: 'Rule-based detection on lab traffic' },
  { name: 'Wazuh', type: 'SIEM', use: 'Central event monitoring and analysis' },
  { name: 'Kali Linux', type: 'Testing OS', use: 'Controlled attack simulation' },
  { name: 'Ubuntu', type: 'Linux host', use: 'Runs the Snort 3 sensor' },
  { name: 'Metasploitable', type: 'Target VM', use: 'Intentionally vulnerable system' },
  { name: 'Windows 10', type: 'Endpoint', use: 'Monitored workstation' },
  { name: 'Sysmon', type: 'Endpoint telemetry', use: 'Detailed Windows system events' },
  { name: 'Wireshark', type: 'Packet analyzer', use: 'Capture and inspection' },
  { name: 'VMware Workstation', type: 'Virtualization', use: 'Hosts the lab machines' },
];

export const implementationSteps = [
  { title: 'Virtual lab environment setup', detail: 'Prepared VMware Workstation to host an isolated lab.' },
  { title: 'Virtual machine configuration and networking', detail: 'Configured the lab machines and the virtual networking between them.' },
  { title: 'Snort 3 installation and configuration', detail: 'Installed Snort 3 on Ubuntu as the network intrusion detection sensor.' },
  { title: 'HOME_NET and EXTERNAL_NET configuration', detail: 'Defined which addresses Snort treats as protected and which as external.' },
  { title: 'Detection rules validation', detail: 'Checked that the configuration and detection rules load correctly.' },
  { title: 'Network traffic generation', detail: 'Generated test traffic inside the controlled lab, including against Metasploitable.' },
  { title: 'ICMP monitoring and detection output', detail: 'Monitored ICMP traffic and analyzed what Snort reported.' },
  { title: 'Wazuh SIEM deployment and dashboard', detail: 'Deployed Wazuh, configured the dashboard, and brought in Snort alerts.' },
  { title: 'Windows endpoint monitoring with Sysmon', detail: 'Installed Sysmon and connected Windows 10 through the Wazuh agent.' },
  { title: 'Event analysis and investigation', detail: 'Reviewed events and investigated them using Wazuh and Wireshark.' },
];

export const investigations: Investigation[] = [
  {
    title: 'ICMP traffic monitoring',
    objective: 'Confirm that the sensor sees ICMP traffic and understand how it is reported.',
    dataSource: 'Snort 3 output on Ubuntu',
    methodology: [
      'Generate ICMP echo traffic between lab hosts',
      'Watch Snort 3 output while the traffic is sent',
      'Compare source, destination, and rule details with what was sent',
    ],
    securityRelevance:
      'Ping is routine, but unexpected ICMP can point to host discovery, so an analyst needs to tell the two apart.',
    evidenceNeeded: 'Snort 3 output showing the ICMP events',
    evidence: {
      src: '/projects/snort-wazuh-lab/snort-icmp-alerts.png',
      alt: 'Ubuntu terminal listing five Snort 3 JSON alerts with the message ICMP Echo Request Detected for rule 1:1000001',
      width: 819,
      height: 564,
    },
    observations:
      'Local rule 1:1000001 (revision 2) raised "ICMP Echo Request Detected" in alert_json.txt, with action "allow", so the traffic was reported and not blocked. The five latest entries show three requests from 192.168.14.131 to 192.168.14.139 about a second apart, and two from 192.168.14.254 to 192.168.14.135 sharing one timestamp.',
  },
  {
    title: 'Suspicious network traffic analysis',
    objective: 'Study what test activity from Kali looks like on the network.',
    dataSource: 'Network traffic between Kali Linux and Metasploitable',
    methodology: [
      'Run a controlled test from Kali against Metasploitable',
      'Note the time, source, destination, and ports involved',
      'Check detection output and the packet capture for the same window',
    ],
    securityRelevance:
      'Recognizing scanning and probing early helps defenders respond before an intrusion progresses.',
    evidenceNeeded: 'The test command and the matching traffic or alert',
  },
  {
    title: 'Snort alert investigation',
    objective: 'Triage an alert and decide what it actually represents.',
    dataSource: 'Snort 3 alerts, also visible in Wazuh',
    methodology: [
      'Read the rule message, signature ID, and addresses',
      'Review the rule to see what condition triggered it',
      'Correlate with the lab activity at that time and decide whether it was expected',
    ],
    securityRelevance:
      'Alert triage is a daily SOC task: separating real concerns from expected or noisy traffic.',
    evidenceNeeded: 'One alert with its rule details',
  },
  {
    title: 'Windows endpoint event monitoring',
    objective: 'Confirm that Windows 10 activity reaches the SIEM and review it.',
    dataSource: 'Wazuh agent on Windows 10',
    methodology: [
      'Check that the agent is connected in the Wazuh dashboard',
      'Perform ordinary actions on the endpoint',
      'Filter events by agent and review what arrived',
    ],
    securityRelevance:
      'Without endpoint visibility, activity on a host after a connection goes unnoticed.',
    evidenceNeeded: 'Wazuh dashboard showing the Windows 10 agent and its events',
  },
  {
    title: 'Sysmon event analysis',
    objective: 'Use detailed process and system events to understand what ran on the endpoint.',
    dataSource: 'Sysmon operational log, forwarded to Wazuh',
    methodology: [
      'Locate Sysmon events for a known action',
      'Read fields such as event ID, process image, command line, and parent process',
      'Compare the event with the action that produced it',
    ],
    securityRelevance:
      'Process lineage and command lines are key evidence when judging whether activity is malicious.',
    evidenceNeeded: 'A Sysmon event with its fields expanded',
    reference: {
      src: '/projects/snort-wazuh-lab/reference-sysmon-event.png',
      alt: 'Example Sysmon process creation event in Windows Event Viewer',
      width: 987,
      height: 730,
    },
  },
  {
    title: 'Packet inspection with Wireshark',
    objective: 'Verify network activity at the packet level.',
    dataSource: 'Packet captures of lab traffic (used independently, not fed into Wazuh)',
    methodology: [
      'Capture traffic during a test',
      'Apply display filters for the protocol and hosts involved',
      'Inspect headers and follow streams where relevant',
    ],
    securityRelevance:
      'Packet captures provide the ground truth for confirming or dismissing what an alert suggests.',
    evidenceNeeded: 'A filtered capture from the lab',
    reference: {
      src: '/projects/snort-wazuh-lab/reference-wireshark-icmp.png',
      alt: 'Example Wireshark capture filtered to large ICMP packets',
      width: 1400,
      height: 655,
    },
  },
  {
    title: 'Centralized security monitoring with Wazuh',
    objective: 'Review network and endpoint events from one platform.',
    dataSource: 'Snort 3 alerts and Windows 10 events in Wazuh',
    methodology: [
      'Filter events by source and time range',
      'Review rule levels and descriptions',
      'Look for network and endpoint events that relate to the same activity',
    ],
    securityRelevance:
      'Centralizing sources lets an analyst build one timeline instead of checking each system separately.',
    evidenceNeeded: 'Wazuh dashboard with both Snort and Windows events',
    reference: {
      src: '/projects/snort-wazuh-lab/reference-wazuh-dashboard.png',
      alt: 'Example Wazuh security events dashboard with alert charts and an alert table',
      width: 2802,
      height: 1768,
    },
  },
];

export const skills = [
  { name: 'Network Security Monitoring', applied: 'Watching lab traffic with Snort 3' },
  { name: 'Intrusion Detection Systems', applied: 'Snort 3 configuration and rule validation' },
  { name: 'SIEM Operations', applied: 'Wazuh deployment and dashboard use' },
  { name: 'Log Analysis', applied: 'Reading Snort alerts and Windows events' },
  { name: 'Endpoint Monitoring', applied: 'Sysmon and the Wazuh agent on Windows 10' },
  { name: 'Network Traffic Analysis', applied: 'Packet inspection in Wireshark' },
  { name: 'Security Event Investigation', applied: 'Triage and correlation of lab events' },
  { name: 'Linux Administration', applied: 'Setting up the Ubuntu sensor host' },
  { name: 'Security Lab Configuration', applied: 'VMs and networking in VMware Workstation' },
];

// TODO: add a `url` to each item once it exists.
export const documentation: DocumentationItem[] = [
  { title: 'Technical documentation', description: 'Setup and configuration notes for the lab.' },
  { title: 'Architecture diagram', description: 'Shown above on this page.', url: '#architecture' },
  { title: 'Configuration screenshots', description: 'Snort 3, Wazuh, and Sysmon configuration.' },
  { title: 'Detection evidence', description: 'Alerts, events, and captures from the investigations.', url: '#investigations' },
  { title: 'Investigation reports', description: 'Written findings for individual investigations.' },
  { title: 'Lessons learned', description: 'What worked, what broke, and what I would change.' },
];
