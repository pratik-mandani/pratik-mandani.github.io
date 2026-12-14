import { useState } from 'react';
import { evChargingProjectData } from '../../data/portfolioData';

export function EvChargingProject() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [simulatorImgError, setSimulatorImgError] = useState<boolean>(false);

  const tabs = [
    { label: 'EoL Station Hardware' },
    { label: 'QC & Testing Flow' },
    { label: 'EV Simulator Validation' },
  ];

  const qcWorkflowSteps = [
    {
      step: '01',
      title: 'Station Assembly & HV Harness Verification',
      detail: '40kW–240kW dual-gun CCS2 cabinet assembly, busbar torque & wiring continuity',
    },
    {
      step: '02',
      title: 'Tera Term Power Module Addressing & CDM Setup',
      detail: '30kW/40kW power module ID assignment via Tera Term; 60kW to 80kW upgrades',
    },
    {
      step: '03',
      title: 'EV Simulator Handshake & Protocol Validation',
      detail: 'IEC 61851-1 control pilot, DIN 70121 / ISO 15118 PLC & OCPP 1.6J verification',
    },
    {
      step: '04',
      title: 'CAN Bus Diagnostics & Pre-Compliance EMI/EMC',
      detail: 'CAN fault isolation, thermal/load stability & EQDC / ARAI EMI/EMC test support',
    },
    {
      step: '05',
      title: 'High-Voltage Safety & EoL Sign-Off',
      detail: 'Insulation Monitoring (IMD), Surge Protection (SPD) & AC/DC contactor validation',
    },
  ];

  return (
    <section id="ev-charging" className="py-10 sm:py-14 border-b border-slate-200 bg-white scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-6 sm:mb-8">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-600 mb-1.5">
            // 03 EV CHARGING &amp; COMMISSIONING
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
            {evChargingProjectData.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {evChargingProjectData.subtitle} • End-of-line CCS2 DC fast charger assembly, Tera Term module addressing, and compliance validation at Griden Power.
          </p>
        </div>

        {/* Main Card Container */}
        <div className="p-4 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl border border-slate-200 bg-slate-50/50 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
            {/* Left Column: Fixed-Height 3-Tab Visual Showcase & EoL QC Scope (6 cols) */}
            <div className="lg:col-span-6 space-y-3">
              {/* Interactive Tabbed Visual Panel */}
              <div className="space-y-2.5">
                <div className="img-frame h-[240px] sm:h-[300px] lg:h-[325px] w-full relative flex items-center justify-center border border-slate-200 overflow-hidden bg-slate-900">
                  {activeTab === 0 && (
                    <div className="w-full h-full relative">
                      <img
                        src="/assets/images/ev-charger-qc.jpg"
                        alt="Dual-gun CCS2 DC Fast Charger on EoL QC Testing Floor"
                        className="w-full h-full object-cover object-[50%_40%] select-none"
                        loading="eager"
                      />
                      <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-slate-900/85 backdrop-blur-sm text-[10px] font-mono font-bold text-white border border-slate-700 shadow-sm">
                        GRIDEN POWER // EOL TESTING FLOOR
                      </div>
                      <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded bg-slate-900/85 backdrop-blur-sm text-[10px] font-mono font-medium text-emerald-300 border border-slate-700 shadow-sm">
                        40KW–240KW DUAL-GUN CCS2 + HMI
                      </div>
                    </div>
                  )}

                  {activeTab === 1 && (
                    <div className="w-full h-full p-3.5 sm:p-4 bg-slate-900 text-slate-100 font-mono flex flex-col justify-between overflow-y-auto">
                      <div className="text-slate-400 text-[10px] uppercase font-bold mb-1.5 flex items-center justify-between">
                        <span>// 5-STEP EOL QC &amp; DIAGNOSTICS WORKFLOW</span>
                        <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                          <span>VERIFIED</span>
                        </span>
                      </div>

                      <div className="space-y-1.5 my-auto">
                        {qcWorkflowSteps.map((item) => (
                          <div
                            key={item.step}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-800/85 border border-slate-700/80 flex items-start gap-2"
                          >
                            <span className="text-[10px] font-bold text-blue-400 shrink-0 mt-0.5">
                              {item.step}
                            </span>
                            <div className="min-w-0">
                              <div className="text-[11px] font-bold text-white leading-tight">
                                {item.title}
                              </div>
                              <div className="text-[10px] text-slate-300 leading-snug mt-0.5">
                                {item.detail}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 2 && (
                    <div className="w-full h-full relative">
                      {!simulatorImgError ? (
                        <>
                          <img
                            src="/assets/images/ev-simulator-test.jpg"
                            alt="CCS2 EV Simulator & Active Load Validation Bench"
                            className="w-full h-full object-cover object-center select-none"
                            loading="lazy"
                            onError={() => setSimulatorImgError(true)}
                          />
                          <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-slate-900/85 backdrop-blur-sm text-[10px] font-mono font-bold text-white border border-slate-700 shadow-sm">
                            EV SIMULATOR // FUNCTIONAL VALIDATION
                          </div>
                          <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded bg-slate-900/85 backdrop-blur-sm text-[10px] font-mono font-medium text-slate-200 border border-slate-700 shadow-sm">
                            IEC 61851-1 • DIN 70121 • ISO 15118
                          </div>
                        </>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-center p-5 bg-slate-100 border border-dashed border-slate-300">
                          <div className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-blue-600 mb-2 shadow-sm">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                          </div>
                          <span className="font-mono text-xs font-bold text-slate-800 uppercase tracking-wider">
                            CCS2 EV Simulator &amp; Active Load Validation Bench
                          </span>
                          <span className="text-[11px] text-slate-600 mt-1.5 max-w-sm leading-relaxed">
                            Simulates vehicle CP/PP states, PLC handshake (DIN 70121 / ISO 15118), OCPP 1.6J session control, and IMD fault trips under load.
                          </span>
                          <span className="mt-2.5 px-2.5 py-0.5 rounded text-[10px] font-mono text-blue-700 bg-blue-50 border border-blue-200">
                            IEC 61851-1 • DIN 70121 • ISO 15118 • OCPP 1.6J
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* 3 Gallery Tabs */}
                <div className="flex flex-wrap gap-1.5">
                  {tabs.map((tab, idx) => (
                    <button
                      key={tab.label}
                      type="button"
                      onClick={() => setActiveTab(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
                        activeTab === idx
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Griden Power Production QC Scope Card */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono font-bold uppercase tracking-wider text-slate-500 text-[10px] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                    Griden Power — EOL QC &amp; Commissioning
                  </span>
                  <span className="text-[10px] font-mono text-blue-600 font-semibold">40KW–240KW</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-slate-700 font-medium">
                  {evChargingProjectData.qcScope.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <span className="text-blue-600 font-bold shrink-0">•</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Overview, Standards, Hardware & Capabilities (6 cols) */}
            <div className="lg:col-span-6 space-y-3">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-600 block mb-0.5">
                  SYSTEM OVERVIEW
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  40kW–240kW CCS2 DC Fast Charger QC &amp; Commissioning
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 mt-1 leading-relaxed">
                  {evChargingProjectData.description}
                </p>
              </div>

              {/* European EV Standards & Protocols Strip */}
              <div className="p-3 rounded-xl border border-blue-200/80 bg-blue-50/50">
                <span className="font-mono font-bold uppercase tracking-wider text-blue-700 text-[10px] block mb-1.5">
                  European EV Standards, Protocols &amp; Compliance
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {evChargingProjectData.standardsAndProtocols.map((std, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-white text-blue-800 border border-blue-200 text-[11px] font-mono font-semibold"
                    >
                      {std}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hardware & Diagnostics Cards */}
              <div className="space-y-2.5">
                <div className="p-3 rounded-xl border border-slate-200 bg-white">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono font-bold uppercase tracking-wider text-slate-500 text-[10px] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                      Charger Hardware &amp; Test Bench
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">CCS2 + TERA TERM</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-slate-800 font-medium">
                    {evChargingProjectData.gatewayHardware.map((hw, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{hw}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-slate-200 bg-white">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono font-bold uppercase tracking-wider text-slate-500 text-[10px] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>
                      Compliance, Protocols &amp; Diagnostics
                    </span>
                    <span className="text-[10px] font-mono text-indigo-600 font-semibold">IEC / DIN / ISO / EMC</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-slate-800 font-medium">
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
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                  Key Capabilities
                </span>
                <div className="flex flex-wrap gap-1.5 text-xs text-slate-700">
                  {evChargingProjectData.capabilities.map((cap, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-medium"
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
