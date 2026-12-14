import { aboutContent } from '../../data/portfolioData';

export function About() {
  const steps = [
    {
      num: '01',
      title: 'Electronics & Hardware',
      desc: 'Component analysis, power conversion, signal isolation, and schematic design.',
    },
    {
      num: '02',
      title: 'Product Development & R&D',
      desc: 'Proteus 8 (Schematic & PCB Layout), hardware integration, component-level troubleshooting, and 200+ systems shipped.',
    },
    {
      num: '03',
      title: 'APIs, Dashboards & Cloud Readiness',
      desc: 'REST APIs, real-time operational dashboards, admin panels, and cloud/IoT-ready backend platforms.',
    },
    {
      num: '04',
      title: 'EV DC Fast Charger QC & EMI/EMC',
      desc: '40kW–240kW CCS2 assembly, Tera Term module addressing, EV simulator (IEC 61851-1 / DIN 70121 / ISO 15118), OCPP 1.6J & EMI/EMC (EQDC / ARAI).',
    },
    {
      num: '05',
      title: 'Embedded Firmware & CAN Bus',
      desc: 'ESP32 & Arduino C/C++ firmware, CAN Bus diagnostics, I2S audio, OLED UI, and sensor interfacing (KOTL).',
    },
  ];

  return (
    <section id="about" className="py-14 sm:py-20 border-b border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Tag */}
        <div className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-600 mb-2">
          // 01 ENGINEERING PROFILE &amp; PHILOSOPHY
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          
          {/* Left Column: Heading & Editorial Paragraphs (7 cols) */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4 sm:mb-6">
              {aboutContent.heading}
            </h2>

            <div className="space-y-4 sm:space-y-5 text-sm sm:text-lg text-slate-700 leading-relaxed">
              {aboutContent.paragraphs.map((p, idx) => (
                <p key={idx} className="font-normal">
                  {p}
                </p>
              ))}
            </div>

            {/* Bottom Summary Callout */}
            <div className="mt-6 sm:mt-8 p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50/60 flex items-start gap-3 sm:gap-4">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0 font-mono text-xs sm:text-sm font-bold">
                ✓
              </div>
              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                <span className="font-semibold text-slate-900">Multi-Discipline Engineering Core:</span> Bridging 40kW–240kW EV DC fast charger QC &amp; EMI/EMC compliance (IEC 61851-1, DIN 70121, ISO 15118, OCPP 1.6J), electromechanical R&amp;D (Proteus 8 Schematic &amp; PCB Layout), embedded CAN/ESP32 firmware, and REST API / IoT-ready backend software.
              </div>
            </div>
          </div>

          {/* Right Column: "How I Work" / Engineering Evolution Process (5 cols) */}
          <div className="lg:col-span-5">
            <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-50/70 border border-slate-200/80">
              <div className="flex items-center justify-between pb-3 mb-6 border-b border-slate-200 text-xs font-mono text-slate-500">
                <span className="font-bold text-slate-900 tracking-wider uppercase">
                  ENGINEERING PROCESS FLOW
                </span>
                <span>01 → 05</span>
              </div>

              {/* Numbered Process Steps with subtle connector line */}
              <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
                {steps.map((step) => (
                  <div key={step.num} className="relative group">
                    {/* Node Dot */}
                    <span className="absolute -left-[27px] top-1.5 w-2 h-2 rounded-full bg-white border-2 border-blue-600"></span>

                    <div className="flex items-baseline gap-2 mb-0.5">
                      <span className="font-mono text-xs font-bold text-blue-600">
                        {step.num}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900">
                        {step.title}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-4 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>R&amp;D DISCIPLINE</span>
                <span className="text-slate-600 font-medium">END-TO-END VERIFIED</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
