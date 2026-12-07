import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Search, Ticket, Upload, Wrench } from 'lucide-react';
import { GENERAL_FAQS } from '../data/siteContent';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { trackConversionEvent } from '../utils/analytics';
import { isValidTenDigitPhone, submitToWeb3Forms } from '../utils/web3forms';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { PrimaryButton } from '../components/ui/Button';

const inputClass =
  'w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-3.5 py-2.5 text-sm text-[#164059] dark:text-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#FBD40B]';
const labelClass = 'block text-xs font-semibold text-[#164059] dark:text-[#CBD5E1] mb-1.5';

export function MaintenanceSupportPage() {
  // Service Request Form
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [systemType, setSystemType] = useState('On-Grid');
  const [issueCategory, setIssueCategory] = useState('Inverter Alert / Fault');
  const [description, setDescription] = useState('');
  const [callbackTime, setCallbackTime] = useState('');
  const [photos, setPhotos] = useState<FileList | null>(null);
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'error';
    message: string;
    requestId?: string;
  }>({ status: 'idle', message: '' });

  // Customer Tracking
  const [trackId, setTrackId] = useState('');
  const [trackLast4, setTrackLast4] = useState('');
  const [trackResult, setTrackResult] = useState<{
    loading: boolean;
    error: string;
    data: {
      requestId: string;
      systemType: string;
      issueCategory: string;
      status: string;
      assignedTechnician: string;
      updatedAt: string;
    } | null;
  }>({ loading: false, error: '', data: null });

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !isValidTenDigitPhone(mobile) || !address.trim() || !description.trim()) {
      setSubmitState({
        status: 'error',
        message: 'Please complete your name, valid 10-digit mobile number, address, and issue description.',
      });
      return;
    }

    setSubmitState({ status: 'submitting', message: '' });

    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('mobile', mobile);
      formData.append('email', email);
      formData.append('installationAddress', address);
      formData.append('systemType', systemType);
      formData.append('issueCategory', issueCategory);
      formData.append('description', description);
      formData.append('preferredCallbackTime', callbackTime);
      const photoNames = photos ? Array.from(photos).slice(0, 3).map((f) => f.name) : [];
      if (photos) {
        Array.from(photos).slice(0, 3).forEach((file) => formData.append('photos', file));
      }

      const [web3Result, dbResult] = await Promise.all([
        submitToWeb3Forms({
          name,
          email: email || undefined,
          phone: mobile,
          systemType,
          issueCategory,
          installationAddress: address,
          preferredCallbackTime: callbackTime || undefined,
          subject: `Maintenance Request - ${issueCategory} (${name.trim()})`,
          message: [
            `Issue Category: ${issueCategory}`,
            `System Type: ${systemType}`,
            `Mobile: ${mobile.trim()}`,
            `Address: ${address.trim()}`,
            callbackTime.trim() ? `Preferred Callback: ${callbackTime.trim()}` : '',
            photoNames.length > 0 ? `Attached Photos: ${photoNames.join(', ')}` : '',
            `Description: ${description.trim()}`,
          ]
            .filter(Boolean)
            .join('\n'),
        }),
        fetch('/api/v1/services/requests', {
          method: 'POST',
          body: formData,
        })
          .then(async (res) => {
            const d = await res.json().catch(() => ({}));
            return {
              ok: Boolean(res.ok && d.ok),
              message: d.message as string | undefined,
              requestId: d.requestId as string | undefined,
            };
          })
          .catch(() => ({ ok: false, message: undefined, requestId: undefined })),
      ]);

      if (!web3Result.ok && !dbResult.ok) {
        setSubmitState({
          status: 'error',
          message: web3Result.message || dbResult.message || 'Unable to submit service request.',
        });
        return;
      }

      const referenceId =
        dbResult.requestId || `SR-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

      setSubmitState({
        status: 'success',
        message:
          dbResult.ok && dbResult.message
            ? dbResult.message
            : `Service request ${referenceId} submitted successfully. Our maintenance desk will reach out shortly.`,
        requestId: referenceId,
      });
      setName('');
      setMobile('');
      setEmail('');
      setAddress('');
      setDescription('');
      setPhotos(null);
    } catch {
      setSubmitState({
        status: 'error',
        message: 'Network error. Please call +91 9889285285 for urgent maintenance.',
      });
    }
  };

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setTrackResult({ loading: true, error: '', data: null });
    try {
      const res = await fetch(
        `/api/v1/services/requests/track/${encodeURIComponent(trackId.trim())}?phoneLast4=${encodeURIComponent(trackLast4.trim())}`,
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setTrackResult({
          loading: false,
          error: data.message || 'Request not found.',
          data: null,
        });
        return;
      }
      setTrackResult({ loading: false, error: '', data: data.request });
    } catch {
      setTrackResult({
        loading: false,
        error: 'Unable to check status right now.',
        data: null,
      });
    }
  };

  return (
    <>
      <SeoMeta
        title="Solar Maintenance & Support in Lucknow"
        description="Log a solar maintenance or repair service request with photo uploads and track service progress by Request ID."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Maintenance & Support' }]}
        kicker="Lifecycle Care & Tracking"
        title="Maintenance & Support"
        subtitle="Submit a solar service request with diagnostic photos or track an existing ticket using your Service Request ID."
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Submit Service Request */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-4">
              <Wrench className="w-5 h-5 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                Log a Maintenance / Repair Request
              </h2>
            </div>

            {submitState.status === 'success' ? (
              <div className="p-6 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/30 space-y-2">
                <div className="flex items-center gap-2 font-bold text-[#217B3F] dark:text-[#63A838]">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Request Logged: {submitState.requestId}</span>
                </div>
                <p className="text-sm text-[#164059] dark:text-[#CBD5E1]">{submitState.message}</p>
                <button
                  type="button"
                  onClick={() => setSubmitState({ status: 'idle', message: '' })}
                  className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline cursor-pointer"
                >
                  Log another service request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitRequest} className="space-y-4">
                {submitState.status === 'error' ? (
                  <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-200">
                    {submitState.message}
                  </p>
                ) : null}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="sr-name" className={labelClass}>
                      Full Name *
                    </label>
                    <input
                      id="sr-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="sr-mobile" className={labelClass}>
                      Mobile Number *
                    </label>
                    <input
                      id="sr-mobile"
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="sr-email" className={labelClass}>
                      Email Address
                    </label>
                    <input
                      id="sr-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="sr-callback" className={labelClass}>
                      Preferred Callback Time
                    </label>
                    <input
                      id="sr-callback"
                      type="text"
                      placeholder="e.g. 10:00 AM – 1:00 PM"
                      value={callbackTime}
                      onChange={(e) => setCallbackTime(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="sr-address" className={labelClass}>
                    Installation Address *
                  </label>
                  <input
                    id="sr-address"
                    type="text"
                    required
                    placeholder="Locality, City (e.g. Gomti Nagar, Lucknow)"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="sr-type" className={labelClass}>
                      System Type
                    </label>
                    <select
                      id="sr-type"
                      value={systemType}
                      onChange={(e) => setSystemType(e.target.value)}
                      className={inputClass}
                    >
                      <option value="On-Grid">On-Grid</option>
                      <option value="Off-Grid">Off-Grid</option>
                      <option value="Hybrid">Hybrid</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="sr-issue" className={labelClass}>
                      Issue Category *
                    </label>
                    <select
                      id="sr-issue"
                      value={issueCategory}
                      onChange={(e) => setIssueCategory(e.target.value)}
                      className={inputClass}
                    >
                      <option value="Inverter Alert / Fault">Inverter Alert / Fault</option>
                      <option value="Low Energy Generation">Low Energy Generation</option>
                      <option value="Preventive Inspection & Cleaning">
                        Preventive Inspection & Cleaning
                      </option>
                      <option value="Battery Backup Issue">Battery Backup Issue</option>
                      <option value="Wiring / Earthing / Net Meter">
                        Wiring / Earthing / Net Meter
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="sr-desc" className={labelClass}>
                    Issue Description *
                  </label>
                  <textarea
                    id="sr-desc"
                    rows={3}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe inverter codes, symptoms, or maintenance needs."
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="sr-photos" className={labelClass}>
                    Upload Diagnostic Photos (JPG/PNG/WebP, max 3 files)
                  </label>
                  <input
                    id="sr-photos"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={(e) => setPhotos(e.target.files)}
                    className="block w-full text-xs text-[#64748B] dark:text-[#CBD5E1] file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#EAF5EE] file:text-[#217B3F] cursor-pointer"
                  />
                </div>

                <PrimaryButton
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                >
                  {submitState.status === 'submitting'
                    ? 'Submitting Request...'
                    : 'Submit Service Request'}
                </PrimaryButton>
              </form>
            )}
          </div>

          {/* Customer Request Tracking */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-4">
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-[#FBD40B]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                  Track Your Service Request
                </h2>
              </div>
              <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
                Enter your Service Request ID (e.g. <code className="font-mono-tabular">SR-1234-AB12</code>) and the last 4 digits of your mobile number.
              </p>

              <form onSubmit={handleTrack} className="space-y-3">
                <div>
                  <label htmlFor="track-id" className={labelClass}>
                    Service Request ID
                  </label>
                  <input
                    id="track-id"
                    type="text"
                    required
                    placeholder="SR-XXXX-XXXXXX"
                    value={trackId}
                    onChange={(e) => setTrackId(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="track-digits" className={labelClass}>
                    Last 4 Digits of Registered Mobile
                  </label>
                  <input
                    id="track-digits"
                    type="text"
                    required
                    maxLength={4}
                    placeholder="e.g. 5285"
                    value={trackLast4}
                    onChange={(e) => setTrackLast4(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <PrimaryButton type="submit" disabled={trackResult.loading} className="w-full">
                  {trackResult.loading ? 'Checking...' : 'Check Request Status'}
                </PrimaryButton>
              </form>

              {trackResult.error ? (
                <p className="text-xs text-red-600 dark:text-red-300">{trackResult.error}</p>
              ) : null}

              {trackResult.data ? (
                <div className="p-4 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/20 space-y-1.5 text-sm">
                  <p className="font-bold text-[#164059] dark:text-white">
                    {trackResult.data.requestId} - {trackResult.data.status}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                    System: {trackResult.data.systemType} · {trackResult.data.issueCategory}
                  </p>
                  <p className="text-xs text-[#217B3F] dark:text-[#63A838] font-semibold">
                    Technician: {trackResult.data.assignedTechnician}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function CareersPage() {
  const [jobs, setJobs] = useState<
    Array<{
      _id: string;
      title: string;
      slug: string;
      department: string;
      location: string;
      employmentType: string;
      experience: string;
      description: string;
      requirements: string[];
    }>
  >([]);
  const [selectedJob, setSelectedJob] = useState<{ _id?: string; title: string }>({
    title: 'General Application',
  });
  const [applicantName, setApplicantName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Lucknow');
  const [experienceYears, setExperienceYears] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [resume, setResume] = useState<File | null>(null);
  const [state, setState] = useState<{ status: 'idle' | 'submitting' | 'success' | 'error'; msg: string }>({
    status: 'idle',
    msg: '',
  });

  useEffect(() => {
    fetch('/api/v1/careers')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items)) setJobs(d.items);
      })
      .catch(() => {});
  }, []);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (applicantName.trim().length < 2 || !email.trim() || !isValidTenDigitPhone(phone)) {
      setState({ status: 'error', msg: 'Please provide your name, email address, and valid 10-digit mobile number.' });
      return;
    }

    setState({ status: 'submitting', msg: '' });
    try {
      const fd = new FormData();
      if (selectedJob._id) fd.append('careerId', selectedJob._id);
      fd.append('jobTitle', selectedJob.title);
      fd.append('applicantName', applicantName);
      fd.append('email', email);
      fd.append('phone', phone);
      fd.append('city', city);
      fd.append('experienceYears', experienceYears);
      fd.append('coverNote', coverNote);
      if (resume) fd.append('resume', resume);

      const [web3Result, dbResult] = await Promise.all([
        submitToWeb3Forms({
          name: applicantName,
          email,
          phone,
          city,
          jobTitle: selectedJob.title,
          experienceYears: experienceYears || undefined,
          resumeFilename: resume?.name || undefined,
          subject: `Job Application (${selectedJob.title}) - ${applicantName.trim()}`,
          message: [
            `Role Applied: ${selectedJob.title}`,
            `Applicant: ${applicantName.trim()}`,
            `Mobile: ${phone.trim()}`,
            `Email: ${email.trim()}`,
            `City: ${city.trim() || 'Lucknow'}`,
            experienceYears.trim() ? `Experience: ${experienceYears.trim()}` : '',
            resume ? `Resume File Selected: ${resume.name}` : '',
            coverNote.trim() ? `Cover Note: ${coverNote.trim()}` : '',
          ]
            .filter(Boolean)
            .join('\n'),
        }),
        fetch('/api/v1/careers/apply', { method: 'POST', body: fd })
          .then(async (res) => {
            const d = await res.json().catch(() => ({}));
            return { ok: Boolean(res.ok && d.ok), message: d.message as string | undefined };
          })
          .catch(() => ({ ok: false, message: undefined })),
      ]);

      if (!web3Result.ok && !dbResult.ok) {
        setState({ status: 'error', msg: web3Result.message || dbResult.message || 'Submission failed.' });
        return;
      }

      setState({
        status: 'success',
        msg:
          dbResult.ok && dbResult.message
            ? dbResult.message
            : 'Thank you! Your job application has been submitted to Satya Solar Solution.',
      });
      setApplicantName('');
      setEmail('');
      setPhone('');
      setCoverNote('');
      setResume(null);
    } catch {
      setState({ status: 'error', msg: 'Unable to submit application right now.' });
    }
  };

  return (
    <>
      <SeoMeta
        title="Careers & Hiring - Satya Solar Solution Lucknow"
        description="Explore open positions in solar engineering, site execution, and operations at Satya Solar Solution in Lucknow and submit your resume."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Careers / Hiring' }]}
        kicker="Join Our Team"
        title="Careers at Satya Solar Solution"
        subtitle="Browse active openings published by our team or submit a general application with your resume."
      />
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
              Current Openings
            </h2>
            {jobs.length === 0 ? (
              <div className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700">
                <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
                  No specific openings are listed right now, or openings are managed in the Admin
                  CMS. You may submit a general application alongside your resume.
                </p>
              </div>
            ) : (
              jobs.map((job) => (
                <article
                  key={job._id}
                  className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838]">
                        {job.department} · {job.employmentType}
                      </p>
                      <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                        {job.title}
                      </h3>
                      <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                        {job.location} {job.experience ? `· ${job.experience}` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedJob({ _id: job._id, title: job.title })}
                      className="px-3 py-1.5 rounded-lg bg-[#FBD40B] hover:bg-[#E5BE00] text-[#111827] text-xs font-bold cursor-pointer shrink-0 transition-colors"
                    >
                      Apply Now
                    </button>
                  </div>
                  <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">{job.description}</p>
                </article>
              ))
            )}
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700">
            <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB] mb-1">
              Apply: {selectedJob.title}
            </h2>
            <p className="text-xs text-[#64748B] dark:text-[#CBD5E1] mb-5">
              Attach your PDF or Word resume (up to 5 MB).
            </p>

            {state.status === 'success' ? (
              <div className="p-5 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] text-sm text-[#217B3F] dark:text-[#63A838] font-semibold">
                {state.msg}
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-4">
                {state.status === 'error' ? (
                  <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-200">
                    {state.msg}
                  </p>
                ) : null}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="job-name" className={labelClass}>
                      Full Name *
                    </label>
                    <input
                      id="job-name"
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="job-phone" className={labelClass}>
                      Phone Number *
                    </label>
                    <input
                      id="job-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="job-email" className={labelClass}>
                      Email Address *
                    </label>
                    <input
                      id="job-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="job-exp" className={labelClass}>
                      Experience (Years)
                    </label>
                    <input
                      id="job-exp"
                      type="text"
                      placeholder="e.g. 2 years in Solar EPC"
                      value={experienceYears}
                      onChange={(e) => setExperienceYears(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="job-city" className={labelClass}>
                    Current City
                  </label>
                  <input
                    id="job-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="job-resume" className={labelClass}>
                    Resume Upload (PDF, DOC, DOCX)
                  </label>
                  <div className="flex items-center gap-2">
                    <Upload className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
                    <input
                      id="job-resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setResume(e.target.files?.[0] || null)}
                      className="text-xs text-[#64748B] dark:text-[#CBD5E1]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="job-note" className={labelClass}>
                    Cover Note
                  </label>
                  <textarea
                    id="job-note"
                    rows={3}
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <PrimaryButton type="submit" disabled={state.status === 'submitting'}>
                  {state.status === 'submitting' ? 'Submitting...' : 'Submit Job Application'}
                </PrimaryButton>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export function ReferAndEarnPage() {
  const { settings } = useSiteSettings();
  const [referrerName, setReferrerName] = useState('');
  const [referrerPhone, setReferrerPhone] = useState('');
  const [referrerEmail, setReferrerEmail] = useState('');
  const [friendName, setFriendName] = useState('');
  const [friendPhone, setFriendPhone] = useState('');
  const [friendCity, setFriendCity] = useState('Lucknow');
  const [notes, setNotes] = useState('');
  const [state, setState] = useState<{ status: 'idle' | 'submitting' | 'success' | 'error'; msg: string; refId?: string }>({
    status: 'idle',
    msg: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      referrerName.trim().length < 2 ||
      !isValidTenDigitPhone(referrerPhone) ||
      friendName.trim().length < 2 ||
      !isValidTenDigitPhone(friendPhone)
    ) {
      setState({ status: 'error', msg: 'Please enter valid names and 10-digit mobile numbers for both you and your friend.' });
      return;
    }

    setState({ status: 'submitting', msg: '' });
    try {
      const [web3Result, dbResult] = await Promise.all([
        submitToWeb3Forms({
          name: referrerName,
          email: referrerEmail || undefined,
          phone: referrerPhone,
          friendName,
          friendPhone,
          friendCity,
          subject: `Solar Referral - ${referrerName.trim()} referred ${friendName.trim()}`,
          message: [
            `Referrer: ${referrerName.trim()} (${referrerPhone.trim()})`,
            referrerEmail.trim() ? `Referrer Email: ${referrerEmail.trim()}` : '',
            `Referred Friend: ${friendName.trim()} (${friendPhone.trim()})`,
            `City: ${friendCity.trim() || 'Lucknow'}`,
            notes.trim() ? `Notes: ${notes.trim()}` : '',
          ]
            .filter(Boolean)
            .join('\n'),
        }),
        fetch('/api/v1/referrals', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            referrerName,
            referrerPhone,
            referrerEmail,
            friendName,
            friendPhone,
            friendCity,
            notes,
          }),
        })
          .then(async (res) => {
            const d = await res.json().catch(() => ({}));
            return {
              ok: Boolean(res.ok && d.ok),
              message: d.message as string | undefined,
              referralId: d.referralId as string | undefined,
            };
          })
          .catch(() => ({ ok: false, message: undefined, referralId: undefined })),
      ]);

      if (!web3Result.ok && !dbResult.ok) {
        setState({ status: 'error', msg: web3Result.message || dbResult.message || 'Could not register referral.' });
        return;
      }

      const refId =
        dbResult.referralId || `REF-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

      setState({
        status: 'success',
        msg:
          dbResult.ok && dbResult.message
            ? dbResult.message
            : 'Thank you! Your solar referral has been submitted to our Lucknow team.',
        refId,
      });
      trackConversionEvent('referral_application');
      setReferrerName('');
      setReferrerPhone('');
      setReferrerEmail('');
      setFriendName('');
      setFriendPhone('');
      setNotes('');
    } catch {
      setState({ status: 'error', msg: 'Unable to submit referral right now.' });
    }
  };

  return (
    <>
      <SeoMeta
        title="Refer a Friend - Refer & Earn"
        description="Register a solar referral in Lucknow with Satya Solar Solution and track your unique Referral ID."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Refer a Friend / Refer & Earn' }]}
        kicker="Referral Program"
        title="Refer a Friend"
        subtitle={settings.referralProgram.rewardSummary}
      />
      <section className="py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-5">
            <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
              Register a Solar Referral
            </h2>

            {state.status === 'success' ? (
              <div className="p-6 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] space-y-2">
                <p className="font-bold text-[#217B3F] dark:text-[#63A838]">
                  Referral Registered - {state.refId}
                </p>
                <p className="text-sm text-[#164059] dark:text-[#CBD5E1]">{state.msg}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {state.status === 'error' ? (
                  <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-200">
                    {state.msg}
                  </p>
                ) : null}

                <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838]">
                  Your Details (Referrer)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={referrerName}
                    onChange={(e) => setReferrerName(e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Your Mobile *"
                    value={referrerPhone}
                    onChange={(e) => setReferrerPhone(e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="email"
                    placeholder="Your Email (optional)"
                    value={referrerEmail}
                    onChange={(e) => setReferrerEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] pt-2">
                  Friend / Contact Details
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Friend's Name *"
                    value={friendName}
                    onChange={(e) => setFriendName(e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Friend's Mobile *"
                    value={friendPhone}
                    onChange={(e) => setFriendPhone(e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="City"
                    value={friendCity}
                    onChange={(e) => setFriendCity(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <textarea
                  rows={2}
                  placeholder="Property type or notes (optional)"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className={inputClass}
                />

                <PrimaryButton type="submit" disabled={state.status === 'submitting'}>
                  {state.status === 'submitting' ? 'Registering...' : 'Register Referral'}
                </PrimaryButton>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export function ChannelPartnerPage() {
  const [businessName, setBusinessName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Lucknow');
  const [stateName, setStateName] = useState('Uttar Pradesh');
  const [businessType, setBusinessType] = useState('Electrical / EPC Contractor');
  const [experience, setExperience] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'submitting' | 'success' | 'error'; msg: string }>({
    type: 'idle',
    msg: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      businessName.trim().length < 2 ||
      contactPerson.trim().length < 2 ||
      !isValidTenDigitPhone(phone) ||
      !email.trim()
    ) {
      setStatus({ type: 'error', msg: 'Please fill in business name, contact person, valid mobile number, and email.' });
      return;
    }

    setStatus({ type: 'submitting', msg: '' });
    try {
      const [web3Result, dbResult] = await Promise.all([
        submitToWeb3Forms({
          name: contactPerson,
          email,
          phone,
          businessName,
          city,
          state: stateName,
          businessType,
          experience: experience || undefined,
          subject: `Channel Partner Application - ${businessName.trim()} (${city.trim()})`,
          message: [
            `Business Name: ${businessName.trim()}`,
            `Contact Person: ${contactPerson.trim()}`,
            `Phone: ${phone.trim()}`,
            `Email: ${email.trim()}`,
            `Location: ${city.trim()}, ${stateName.trim()}`,
            `Business Type: ${businessType.trim()}`,
            experience.trim() ? `Experience: ${experience.trim()}` : '',
            message.trim() ? `Message: ${message.trim()}` : '',
          ]
            .filter(Boolean)
            .join('\n'),
        }),
        fetch('/api/v1/partners/apply', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            businessName,
            contactPerson,
            phone,
            email,
            city,
            state: stateName,
            businessType,
            experience,
            message,
          }),
        })
          .then(async (res) => {
            const d = await res.json().catch(() => ({}));
            return { ok: Boolean(res.ok && d.ok), message: d.message as string | undefined };
          })
          .catch(() => ({ ok: false, message: undefined })),
      ]);

      if (!web3Result.ok && !dbResult.ok) {
        setStatus({ type: 'error', msg: web3Result.message || dbResult.message || 'Could not submit application.' });
        return;
      }

      setStatus({
        type: 'success',
        msg:
          dbResult.ok && dbResult.message
            ? dbResult.message
            : 'Thank you! Your channel partner application has been submitted to Satya Solar Solution.',
      });
      trackConversionEvent('channel_partner_application', { city });
      setBusinessName('');
      setContactPerson('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus({ type: 'error', msg: 'Unable to submit right now.' });
    }
  };

  return (
    <>
      <SeoMeta
        title="Become a Channel Partner - Satya Solar Solution"
        description="Apply to become an authorized Satya Solar Solution channel partner across Lucknow and Uttar Pradesh."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Become a Channel Partner' }]}
        kicker="Partner Network"
        title="Become a Channel Partner"
        subtitle="Collaborate with Satya Solar Solution across residential, commercial, and agricultural solar territories."
      />
      <section className="py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-5">
            <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
              Channel Partner Application
            </h2>
            {status.type === 'success' ? (
              <div className="p-5 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] text-sm font-semibold text-[#217B3F] dark:text-[#63A838]">
                {status.msg}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {status.type === 'error' ? (
                  <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-200">
                    {status.msg}
                  </p>
                ) : null}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cp-biz" className={labelClass}>
                      Business Name *
                    </label>
                    <input
                      id="cp-biz"
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="cp-person" className={labelClass}>
                      Contact Person *
                    </label>
                    <input
                      id="cp-person"
                      type="text"
                      required
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cp-phone" className={labelClass}>
                      Phone *
                    </label>
                    <input
                      id="cp-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="cp-email" className={labelClass}>
                      Email *
                    </label>
                    <input
                      id="cp-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="cp-city" className={labelClass}>
                      City *
                    </label>
                    <input
                      id="cp-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="cp-state" className={labelClass}>
                      State *
                    </label>
                    <input
                      id="cp-state"
                      type="text"
                      required
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="cp-type" className={labelClass}>
                      Business Type *
                    </label>
                    <input
                      id="cp-type"
                      type="text"
                      required
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cp-exp" className={labelClass}>
                    Industry Experience
                  </label>
                  <input
                    id="cp-exp"
                    type="text"
                    placeholder="e.g. 4 years in electrical distribution / solar sales"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="cp-msg" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    id="cp-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <PrimaryButton type="submit" disabled={status.type === 'submitting'}>
                  {status.type === 'submitting' ? 'Submitting...' : 'Submit Partner Application'}
                </PrimaryButton>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export function HelpCenterPage() {
  const [query, setQuery] = useState('');
  const [articles, setArticles] = useState<
    Array<{ _id: string; title: string; category: string; summary: string; content: string }>
  >([]);
  const [ticketName, setTicketName] = useState('');
  const [ticketPhone, setTicketPhone] = useState('');
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketFeedback, setTicketFeedback] = useState('');

  useEffect(() => {
    fetch(`/api/v1/help?q=${encodeURIComponent(query)}`)
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items)) setArticles(d.items);
      })
      .catch(() => {});
  }, [query]);

  const submitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setTicketFeedback('');
    if (
      ticketName.trim().length < 2 ||
      !isValidTenDigitPhone(ticketPhone) ||
      !ticketSubject.trim() ||
      !ticketMessage.trim()
    ) {
      setTicketFeedback('Please enter your name, valid 10-digit phone number, subject, and message.');
      return;
    }

    try {
      const [web3Result, dbResult] = await Promise.all([
        submitToWeb3Forms({
          name: ticketName,
          phone: ticketPhone,
          subject: `Support Ticket: ${ticketSubject.trim()} - ${ticketName.trim()}`,
          message: [
            `Subject: ${ticketSubject.trim()}`,
            `Mobile: ${ticketPhone.trim()}`,
            `Details: ${ticketMessage.trim()}`,
          ].join('\n'),
        }),
        fetch('/api/v1/support/tickets', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: ticketName,
            phone: ticketPhone,
            subject: ticketSubject,
            message: ticketMessage,
          }),
        })
          .then(async (res) => {
            const d = await res.json().catch(() => ({}));
            return { ok: Boolean(res.ok && d.ok), message: d.message as string | undefined };
          })
          .catch(() => ({ ok: false, message: undefined })),
      ]);

      if (!web3Result.ok && !dbResult.ok) {
        setTicketFeedback(web3Result.message || dbResult.message || 'Could not submit ticket.');
        return;
      }

      setTicketFeedback(
        dbResult.ok && dbResult.message
          ? dbResult.message
          : 'Support ticket submitted! Our Lucknow help desk will reach out shortly.',
      );
      setTicketName('');
      setTicketPhone('');
      setTicketSubject('');
      setTicketMessage('');
    } catch {
      setTicketFeedback('Unable to submit support ticket right now.');
    }
  };

  return (
    <>
      <SeoMeta
        title="Help Center - Satya Solar Solution"
        description="Search help articles, solar maintenance guides, or open a support ticket with Satya Solar Solution."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Help Center' }]}
        kicker="Customer Support"
        title="Help Center"
        subtitle="Browse guidance articles or raise a support ticket."
      />
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-xl">
            <label htmlFor="help-search" className={labelClass}>
              Search Help Articles
            </label>
            <input
              id="help-search"
              type="search"
              placeholder="Search net metering, site visit, maintenance..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.length > 0
              ? articles.map((a) => (
                  <article
                    key={a._id}
                    className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2"
                  >
                    <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838]">
                      {a.category}
                    </p>
                    <h2 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                      {a.title}
                    </h2>
                    <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">{a.content}</p>
                  </article>
                ))
              : GENERAL_FAQS.map((item) => (
                  <div
                    key={item.question}
                    className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700"
                  >
                    <h2 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB] mb-2">
                      {item.question}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                      {item.answer}
                    </p>
                  </div>
                ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-slate-200 dark:border-slate-800">
            <div className="lg:col-span-5 space-y-2">
              <div className="flex items-center gap-2">
                <Ticket className="w-5 h-5 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                  Open a Support Ticket
                </h2>
              </div>
              <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
                For existing installation technical care, you can also{' '}
                <Link to="/maintenance-support" className="font-semibold text-[#217B3F] dark:text-[#63A838] underline">
                  log a Maintenance Service Request
                </Link>
                .
              </p>
            </div>
            <form onSubmit={submitTicket} className="lg:col-span-7 space-y-3 p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700">
              {ticketFeedback ? (
                <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838]">
                  {ticketFeedback}
                </p>
              ) : null}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={ticketName}
                  onChange={(e) => setTicketName(e.target.value)}
                  className={inputClass}
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number *"
                  value={ticketPhone}
                  onChange={(e) => setTicketPhone(e.target.value)}
                  className={inputClass}
                />
              </div>
              <input
                type="text"
                required
                placeholder="Subject *"
                value={ticketSubject}
                onChange={(e) => setTicketSubject(e.target.value)}
                className={inputClass}
              />
              <textarea
                rows={3}
                required
                placeholder="Describe how our team can help *"
                value={ticketMessage}
                onChange={(e) => setTicketMessage(e.target.value)}
                className={inputClass}
              />
              <PrimaryButton type="submit">Submit Support Ticket</PrimaryButton>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export function WarrantyPage() {
  const [sections, setSections] = useState<Array<{ heading: string; body: string }>>([
    {
      heading: 'Solar Panel Warranty',
      body: 'Solar PV module product and linear performance warranties follow official manufacturer terms specified per selected panel model in your signed proposal.',
    },
    {
      heading: 'Inverter Warranty',
      body: 'On-Grid, Off-Grid, and Hybrid inverter warranties are governed by the respective inverter OEM schedule documented upon handover.',
    },
    {
      heading: 'Product Warranty & Installation Workmanship',
      body: 'Mounting hardware, balance-of-system components, and installation workmanship coverage are itemized in every formal project contract.',
    },
    {
      heading: 'Maintenance Terms, Claim Procedure & Exclusions',
      body: 'Warranty claims require valid serial logs and adherence to recommended cleaning and safety practices. Physical damage, unauthorized alterations, and force majeure events are excluded.',
    },
  ]);

  useEffect(() => {
    fetch('/api/v1/pages/warranty-guarantee')
      .then((r) => r.json())
      .then((d) => {
        if (d.page?.sections?.length) setSections(d.page.sections);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <SeoMeta
        title="Warranty & Guarantee Information"
        description="Editable warranty coverage details for solar panels, inverters, installation workmanship, maintenance terms, and claim procedures."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Warranty & Guarantee' }]}
        kicker="Quality Assurance"
        title="Warranty & Guarantee"
        subtitle="Clear separation between OEM component warranties and installation workmanship support."
      />
      <section className="py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {sections.map((sec) => (
            <div
              key={sec.heading}
              className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2"
            >
              <h2 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                {sec.heading}
              </h2>
              <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function FaqsPage() {
  const [faqs, setFaqs] = useState<Array<{ question: string; answer: string; category?: string }>>(
    GENERAL_FAQS,
  );

  useEffect(() => {
    fetch('/api/v1/faqs')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items) && d.items.length > 0) setFaqs(d.items);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <SeoMeta
        title="Frequently Asked Questions"
        description="Answers to common questions about rooftop solar in Lucknow, On-Grid vs Hybrid systems, PM Surya Ghar, and billing."
      />
      <PageBanner
        breadcrumbs={[{ label: 'FAQs' }]}
        kicker="Common Questions"
        title="Frequently Asked Questions"
        subtitle="Clear, straightforward answers without exaggerated claims."
      />
      <section className="py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700"
            >
              {faq.category ? (
                <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] mb-1">
                  {faq.category}
                </p>
              ) : null}
              <h2 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB] mb-2">
                {faq.question}
              </h2>
              <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
