import { Calculator, Zap } from 'lucide-react';
import { PrimaryButton } from '../../components/ui/Button';
import { Reveal } from '../../components/ui/Motion';
import { Link } from 'react-router-dom';

export function CalculatorIntroSection() {
  return (
    <section
      id="solar-calculator-intro"
      className="py-10 sm:py-14 lg:py-16 overflow-x-clip bg-white dark:bg-[#111827]"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] lg:rounded-[36px] bg-[#102F42] dark:bg-[#1F2937] text-white border border-slate-800 px-5 py-10 sm:px-10 sm:py-16 lg:px-14">
          {/* Subtle Ambient Solar Radial Glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#FBD40B]/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
            <Reveal direction="left" className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold tracking-wider uppercase text-[#FDE45C]">
                Solar Sizing & Energy Yield Tools
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                Calculate Your Solar Savings.
              </h2>
              <p className="text-sm sm:text-lg leading-relaxed text-slate-300 max-w-2xl">
                Estimate your recommended solar system capacity from your electricity bill, or
                analyze daily and annual kWh energy generation using configurable irradiation
                assumptions for Lucknow, Uttar Pradesh.
              </p>
              <div className="pt-3 flex flex-col sm:flex-row sm:flex-wrap gap-3.5">
                <PrimaryButton to="/calculators/solar-installation" className="w-full sm:w-auto">
                  <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Calculate Now</span>
                </PrimaryButton>
                <Link
                  to="/calculators/solar-energy"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm min-h-[44px] px-5 sm:px-6 py-3 transition-colors w-full sm:w-auto sm:whitespace-nowrap shrink-0 text-center"
                >
                  <Zap className="w-4 h-4 text-[#FDE45C] shrink-0" aria-hidden="true" />
                  <span>Solar Energy Yield Calculator</span>
                </Link>
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-5">
              <div className="rounded-[20px] sm:rounded-[24px] bg-[#0B1E2B] border border-white/10 p-5 sm:p-7 space-y-4 shadow-lg">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                  <span className="text-sm font-bold text-white">
                    Live Calculator Capabilities
                  </span>
                  <span className="text-xs text-[#63A838] font-semibold shrink-0">Interactive</span>
                </div>
                <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                  <div className="flex items-center justify-between gap-3 py-2 border-b border-white/10">
                    <span>Monthly Electricity Bill / Units</span>
                    <span className="font-mono-tabular text-[#FDE45C] font-semibold shrink-0">kW Sizing</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-2 border-b border-white/10">
                    <span>Shadow-Free Roof Area</span>
                    <span className="font-mono-tabular text-[#FDE45C] font-semibold shrink-0">Sq. Ft. Check</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-2 border-b border-white/10">
                    <span>System Topology</span>
                    <span className="font-mono-tabular text-[#FDE45C] font-semibold shrink-0">On-Grid / Hybrid</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-2">
                    <span>Generation & CO₂ Impact</span>
                    <span className="font-mono-tabular text-[#FDE45C] font-semibold shrink-0">kWh & Tons</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
