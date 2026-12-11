import { ArrowDown, ArrowRight } from 'lucide-react';

function Node({ name, detail, highlight = false }: { name: string; detail: string; highlight?: boolean }) {
  return (
    <div
      className={`min-w-0 rounded-lg border px-4 py-3 text-center ${
        highlight ? 'border-brand-500/60 bg-brand-500/10' : 'border-base-border-hover bg-base-elevated'
      }`}
    >
      <p className="text-sm font-semibold text-white">{name}</p>
      <p className="mt-0.5 text-xs text-gray-400">{detail}</p>
    </div>
  );
}

function Flow({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-2">
      <ArrowDown className="h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
      <span className="font-mono text-xs text-gray-400">{label}</span>
    </div>
  );
}

export function LabDiagram() {
  return (
    <figure className="card-surface p-4 sm:p-6">
      <div className="rounded-xl border border-dashed border-sky-400/30 p-3 sm:p-5">
        <p className="mb-4 font-mono text-xs text-sky-300">VMware Workstation · virtual lab</p>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Network path */}
          <div role="group" aria-label="Network detection path" className="flex flex-col">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-300">Network path</p>
            <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-2">
              <Node name="Kali Linux" detail="Controlled testing" />
              <div className="flex items-center">
                <ArrowRight className="h-4 w-4 text-brand-400" aria-hidden="true" />
                <span className="sr-only">sends test traffic to</span>
              </div>
              <Node name="Metasploitable" detail="Vulnerable target" />
            </div>
            <Flow label="lab network traffic" />
            <Node name="Snort 3 on Ubuntu" detail="Network intrusion detection" />
            <div className="mt-auto">
              <Flow label="Snort alerts to Wazuh" />
            </div>
          </div>

          {/* Endpoint path */}
          <div role="group" aria-label="Endpoint telemetry path" className="flex flex-col">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-300">Endpoint path</p>
            <Node name="Windows 10" detail="Monitored endpoint" />
            <Flow label="system activity" />
            <Node name="Sysmon" detail="Windows system and security events" />
            <div className="mt-auto">
              <Flow label="to Wazuh via its agent" />
            </div>
          </div>
        </div>

        <Node name="Wazuh SIEM" detail="Centralized monitoring, analysis, and dashboard" highlight />
      </div>

      <div className="mt-4 rounded-xl border border-dashed border-base-border-hover p-4">
        <p className="text-sm font-semibold text-white">Wireshark</p>
        <p className="mt-1 text-xs leading-relaxed text-gray-400">
          Independent investigation tool. Used to capture and inspect lab packets by hand; it does not send data to
          Wazuh or Snort.
        </p>
      </div>

      <figcaption className="mt-4 text-xs leading-relaxed text-gray-500">
        Arrows show traffic and implemented integrations. The separate dashed box marks a tool used on its own. This is
        a logical view, so addresses and virtual network adapters are not shown.
      </figcaption>
    </figure>
  );
}
