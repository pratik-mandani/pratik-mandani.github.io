import { evChargingProjectData } from '../../data/portfolioData';

export function EvChargingProject() {
  return (
    <section id="ev-charging" className="py-14 sm:py-20 border-b border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-600 mb-2">
            // 04 EV CHARGING &amp; CAN DIAGNOSTICS
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            {evChargingProjectData.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {evChargingProjectData.subtitle} • End-of-line CCS2 DC fast charger assembly, wiring verification, and safety validation at Griden Power.
          </p>
        </div>

        {/* Main Card Container */}
        <div className="p-4 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl border border-slate-200 bg-slate-50/50 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Left Column: Technical Blueprint Pipeline & QC Scope (6 cols) */}
            <div className="lg:col-span-6 space-y-4">
              {/* System Architecture Blueprint */}
              <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-800 bg-slate-900 text-slate-100 font-mono text-[11px] shadow-sm">
                <div className="text-slate-400 text-[10px] uppercase font-bold mb-3 flex items-center justify-between">
                  <span>// CCS2 DC FAST CHARGER QC PIPELINE</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>ACTIVE</span>
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="p-2.5 rounded-lg bg-slate-800/90 border border-slate-700">
                    <div className="font-bold text-white">40kW–240kW CCS2 DC Fast Charger</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      CDM Controller • 30kW/40kW Power Modules • IMD / SPD / Contactors
                    </div>
                  </div>

                  <div className="pl-3 border-l-2 border-blue-500/70 space-y-1.5 text-[11px] text-slate-300">
                    <div>
                      ├─ Wiring Verification &amp; CDM Addressing{' '}
                      <span className="text-blue-400">(60kW → 80kW Upgrades)</span>
                    </div>
                    <div>
                      └─ Functional Validation ──{' '}
                      <span className="font-semibold text-white">CCS2 EV Simulator Bench</span>
                    </div>
                  </div>

                  <div className="pl-6 border-l-2 border-emerald-500/70 space-y-1 text-[11px] text-emerald-300">
                    <div>
                      ├─ <span className="font-semibold text-white">CAN Bus Diagnostics</span> &amp; Fault Isolation
                    </div>
                    <div>├─ High-Voltage IMD &amp; SPD Safety Checks</div>
                    <div>└─ AC/DC Contactor Switching &amp; EOL QC Sign-Off</div>
                  </div>
                </div>
              </div>

              {/* Griden Power Production QC Scope Card */}
              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono font-bold uppercase tracking-wider text-slate-500 text-[11px] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                    Griden Power — EOL QC &amp; Commissioning
                  </span>
                  <span className="text-[10px] font-mono text-blue-600 font-semibold">40KW–240KW</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-700 font-medium">
                  {evChargingProjectData.qcScope.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <span className="text-blue-600 font-bold shrink-0">•</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Overview, Gateway Specs & Capabilities (6 cols) */}
            <div className="lg:col-span-6 space-y-4">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 block mb-1">
                  SYSTEM OVERVIEW
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  40kW–240kW CCS2 DC Fast Charger QC &amp; Commissioning
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {evChargingProjectData.description}
                </p>
              </div>

              {/* Hardware & Diagnostics Cards */}
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono font-bold uppercase tracking-wider text-slate-500 text-[11px] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                      Charger Hardware &amp; Test Bench
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">CCS2 + CDM</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-800 font-medium">
                    {evChargingProjectData.gatewayHardware.map((hw, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{hw}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono font-bold uppercase tracking-wider text-slate-500 text-[11px] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>
                      Safety Testing &amp; Diagnostics
                    </span>
                    <span className="text-[10px] font-mono text-indigo-600 font-semibold">CAN BUS / IMD / SPD</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-800 font-medium">
                    {evChargingProjectData.gatewayStack.map((st, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <span className="text-indigo-600 font-bold">•</span>
                        <span>{st}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Key Capabilities */}
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Key Capabilities
                </span>
                <div className="flex flex-wrap gap-1.5 text-xs text-slate-700">
                  {evChargingProjectData.capabilities.map((cap, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-medium"
                    >
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>{cap}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
