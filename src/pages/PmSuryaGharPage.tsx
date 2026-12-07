import { CheckCircle2, Info } from 'lucide-react';
import { PM_SURYA_GHAR_FAQS } from '../data/siteContent';
import { useConsultation } from '../contexts/ConsultationContext';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { PrimaryButton } from '../components/ui/Button';

const PROCESS_STEPS = [
  'Register on the official Government of India PM Surya Ghar national portal using your electricity consumer number.',
  'Submit rooftop solar application for DISCOM technical feasibility evaluation.',
  'Complete site assessment and system installation through compliant engineering guidelines.',
  'Apply for net-metering inspection and commissioning verification with your local utility.',
  'Track subsidy processing directly via the official government portal upon inspection approval.',
];

export function PmSuryaGharPage() {
  const { openConsultation } = useConsultation();

  return (
    <>
      <SeoMeta
        title="PM Surya Ghar Yojana Lucknow - Residential Rooftop Solar Guide"
        description="Overview, eligibility criteria, application process, and residential assistance for PM Surya Ghar Yojana in Lucknow with Satya Solar Solution."
      />
      <PageBanner
        breadcrumbs={[{ label: 'PM Surya Ghar Yojana' }]}
        kicker="Residential Solar Scheme Guidance"
        title="Bring Solar Home with PM Surya Ghar Yojana."
        subtitle="Clear, transparent residential guidance for homeowners in Lucknow exploring grid-connected rooftop solar under the national scheme."
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                Scheme Overview & How We Assist
              </h2>
              <p className="text-base leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                PM Surya Ghar: Muft Bijli Yojana is designed to promote residential rooftop solar
                adoption across India. Homeowners in Lucknow can use grid-connected solar PV systems
                to generate daytime clean power and offset household consumption via net metering.
              </p>

              <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB] pt-2">
                Typical Application Workflow
              </h3>
              <ol className="space-y-3">
                {PROCESS_STEPS.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm sm:text-base text-[#164059] dark:text-slate-200">
                    <span className="font-mono-tabular text-xs font-bold px-2 py-1 rounded bg-slate-50 dark:bg-[#263244] border border-[#FBD40B]/60 text-[#164059] dark:text-[#FBD40B] shrink-0">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="pt-4">
                <PrimaryButton onClick={() => openConsultation('PM Surya Ghar Yojana')}>
                  Get Assistance with PM Surya Ghar
                </PrimaryButton>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-3">
                <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                  General Eligibility Checklist
                </h3>
                <ul className="space-y-2.5 text-sm text-[#64748B] dark:text-[#CBD5E1]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Indian residential property owner with active domestic electricity connection.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Suitable unshaded rooftop space capable of supporting mounting structures.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Matching identity, electricity bill, and bank account records as required by portal norms.</span>
                  </li>
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/20 dark:border-slate-700 flex items-start gap-3">
                <Info className="w-5 h-5 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-[#164059]/85 dark:text-[#CBD5E1]">
                  <strong>Important Transparency Notice:</strong> Satya Solar Solution does not publish
                  unverified subsidy figures or guarantee subsidy approval. All subsidy entitlements
                  and disbursement rules are governed strictly by official MNRE / UPNEDA / DISCOM
                  guidelines active at the time of application.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl font-bold text-[#164059] dark:text-[#F9FAFB] mb-6">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PM_SURYA_GHAR_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700"
                >
                  <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB] mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
