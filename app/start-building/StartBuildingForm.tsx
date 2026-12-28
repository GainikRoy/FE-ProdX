'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import AnimatedGridPattern from '../../components/ui/AnimatedGridPattern';
import { getTrackingAttribution } from '../../lib/trackingSession';
import { buildQuestionnaireSummary, questionFieldName, QUESTIONNAIRES, type InquiryType } from '../../lib/questionnaires';
import './StartBuildingForm.css';

const STAGE_OPTIONS = [
  { value: 'idea', label: 'Idea' },
  { value: 'mvp', label: 'MVP' },
  { value: 'launched', label: 'Launched' },
  { value: 'scaling', label: 'Scaling' },
];

// Same backend values, minus the MVP stage, which does not apply to a brand.
const MARKETING_STAGE_OPTIONS = [
  { value: 'idea', label: 'Pre-launch' },
  { value: 'launched', label: 'Launched' },
  { value: 'scaling', label: 'Scaling' },
];

const INQUIRY_TYPES: { value: InquiryType; label: string }[] = [
  { value: 'mvp', label: 'Build a product' },
  { value: 'marketing', label: 'Grow a brand' },
];

const ALLOWED_DECK_TYPES = [
  'application/pdf',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/x-iwork-keynote-sffkeynote',
];
const ALLOWED_DECK_EXTENSIONS = ['pdf', 'ppt', 'pptx', 'key'];
const MAX_DECK_SIZE_BYTES = 20 * 1024 * 1024;

const API_URL = (process.env.NEXT_PUBLIC_INQUIRY_API_URL ?? '').replace(/\/+$/, '');

const getFileExtension = (fileName: string) => fileName.split('.').pop()?.toLowerCase() ?? '';

// HTML5 `type="email"` accepts single-label domains (e.g. "user@localhost"),
// which the backend's email validator rejects. Require a dotted domain here too.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMAIL_MAX_LENGTH = 254; // RFC 5321 max mailbox length

const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 100;

// Digits with optional leading "+" and common separators (spaces, dashes, parens).
const PHONE_PATTERN = /^\+?[0-9\s\-()]{7,20}$/;
const PHONE_MIN_LENGTH = 7;
const PHONE_MAX_LENGTH = 20;

const STARTUP_NAME_MAX_LENGTH = 150;
const INDUSTRY_MAX_LENGTH = 100;
const DESCRIPTION_MIN_LENGTH = 10;
// The API accepts 2000 characters. The rest is reserved for questionnaire answers.
const DESCRIPTION_MAX_LENGTH = 1400;
const HELP_MAX_LENGTH = 1000;

const getResponseError = async (response: Response, fallback: string) => {
  try {
    const body = (await response.json()) as { message?: string; detail?: string; error?: string };
    return body.message ?? body.detail ?? body.error ?? fallback;
  } catch {
    return fallback;
  }
};

const StartBuildingForm: React.FC = () => {
  const searchParams = useSearchParams();
  const source = searchParams.get('ref') ?? 'start_building_page';
  const serviceHint = searchParams.get('service');
  const [inquiryType, setInquiryType] = useState<InquiryType>(source.startsWith('marketing') ? 'marketing' : 'mvp');
  const isMarketingInquiry = inquiryType === 'marketing';
  const stageOptions = isMarketingInquiry ? MARKETING_STAGE_OPTIONS : STAGE_OPTIONS;

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const reduceMotion = useReducedMotion();
  const rise = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 22, filter: 'blur(7px)' },
    animate: reduceMotion ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] },
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: hidden field real visitors never fill.
    if (data.get('website')) {
      setStatus('success');
      return;
    }

    const name = String(data.get('name') ?? '').trim();
    if (name.length < NAME_MIN_LENGTH || name.length > NAME_MAX_LENGTH) {
      setStatus('error');
      setErrorMsg(`Name must be between ${NAME_MIN_LENGTH} and ${NAME_MAX_LENGTH} characters.`);
      return;
    }

    const email = String(data.get('email') ?? '').trim();
    if (!EMAIL_PATTERN.test(email) || email.length > EMAIL_MAX_LENGTH) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const whatsapp = String(data.get('whatsapp') ?? '').trim();
    if (whatsapp && !PHONE_PATTERN.test(whatsapp)) {
      setStatus('error');
      setErrorMsg('Please enter a valid WhatsApp number (digits only, 7-20 characters).');
      return;
    }

    const startupName = String(data.get('startup_name') ?? '').trim();
    if (startupName.length > STARTUP_NAME_MAX_LENGTH) {
      setStatus('error');
      setErrorMsg(`Startup name must be under ${STARTUP_NAME_MAX_LENGTH} characters.`);
      return;
    }

    const industry = String(data.get('industry') ?? '').trim();
    if (industry.length > INDUSTRY_MAX_LENGTH) {
      setStatus('error');
      setErrorMsg(`Industry must be under ${INDUSTRY_MAX_LENGTH} characters.`);
      return;
    }

    const description = String(data.get('building_description') ?? '').trim();
    if (description.length < DESCRIPTION_MIN_LENGTH || description.length > DESCRIPTION_MAX_LENGTH) {
      setStatus('error');
      setErrorMsg(`Please describe ${isMarketingInquiry ? 'what you want to grow' : "what you're building"} in ${DESCRIPTION_MIN_LENGTH}-${DESCRIPTION_MAX_LENGTH} characters.`);
      return;
    }

    const help = String(data.get('how_can_we_help') ?? '').trim();
    if (help.length > HELP_MAX_LENGTH) {
      setStatus('error');
      setErrorMsg(`"How can we help" must be under ${HELP_MAX_LENGTH} characters.`);
      return;
    }

    const file = data.get('pitch_deck') as File | null;
    // An <input type="file"> with nothing chosen still yields a File with name "".
    const hasFile = Boolean(file && file.name);
    if (hasFile && file) {
      if (file.size === 0) {
        setStatus('error');
        setErrorMsg('The selected pitch deck file appears to be empty. Please choose a different file.');
        return;
      }
      const extension = getFileExtension(file.name);
      // Some browsers leave File.type blank for Keynote and PowerPoint files,
      // so accept either a recognised MIME type or a recognised file extension.
      if (!ALLOWED_DECK_TYPES.includes(file.type) && !ALLOWED_DECK_EXTENSIONS.includes(extension)) {
        setStatus('error');
        setErrorMsg('Pitch deck must be a PDF, PowerPoint, or Keynote file.');
        return;
      }
      if (file.size > MAX_DECK_SIZE_BYTES) {
        setStatus('error');
        setErrorMsg('Pitch deck must be under 20MB.');
        return;
      }
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      if (!API_URL) {
        throw new Error('The enquiry form is not configured yet. Please email us directly at hello@prodxstudio.com.');
      }

      let pitchDeckKey: string | null = null;

      if (hasFile && file) {
        const uploadData = new FormData();
        uploadData.set('file', file);

        const uploadRes = await fetch(`${API_URL}/inbound/pitch-deck-upload`, {
          method: 'POST',
          body: uploadData,
        });
        if (!uploadRes.ok) {
          throw new Error(await getResponseError(uploadRes, 'The pitch deck could not be uploaded. Please try again or submit without it.'));
        }
        const { file_key: fileKey } = (await uploadRes.json()) as { file_key?: string };
        if (!fileKey) throw new Error('The pitch deck upload did not return a file reference. Please try again.');
        pitchDeckKey = fileKey;
      }

      const attribution = getTrackingAttribution();
      const res = await fetch(`${API_URL}/inbound/founder-inquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          whatsapp: data.get('whatsapp') || null,
          startup_name: data.get('startup_name') || null,
          stage: data.get('stage') || null,
          industry: data.get('industry') || null,
          building_description: `${description}\n\n${buildQuestionnaireSummary(inquiryType, data)}`,
          pitch_deck_key: pitchDeckKey,
          how_can_we_help: data.get('how_can_we_help') || null,
          source,
          lead_id: attribution?.leadId ?? null,
          tracking_session_id: attribution?.sessionId ?? null,
        }),
      });

      if (!res.ok) {
        throw new Error(await getResponseError(res, 'Your enquiry could not be sent. Please try again or email us directly.'));
      }

      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err instanceof TypeError
          ? 'We could not reach the enquiry service. Please check your connection and try again, or email us directly at hello@prodxstudio.com.'
          : err instanceof Error
            ? err.message
            : 'Something went wrong — please try again, or email us directly at hello@prodxstudio.com.',
      );
    }
  };

  return (
    <section className="start-building-section">
      <AnimatedGridPattern className="start-building-grid" />
      <div className="container start-building-layout">
        <motion.header className="start-building-header" {...rise()}>
          <p className="start-building-kicker">{isMarketingInquiry ? 'A growth session for ambitious brands' : 'A working session for founders'}</p>
          <h1>{isMarketingInquiry ? <>Let&apos;s grow<br /><em>what&apos;s next.</em></> : <>Let&apos;s shape<br /><em>what&apos;s next.</em></>}</h1>
          <p className="start-building-lede">{isMarketingInquiry ? 'Bring your brand, current marketing, and growth challenge. We’ll identify the clearest opportunities across strategy, creative, acquisition, conversion, and retention.' : 'Bring an idea, rough brief, or deck. We’ll help turn it into a clear MVP plan, build estimate, and stronger foundation for a funding conversation.'}</p>
          <div className="start-building-outcomes" aria-label="What you will leave with">
            {(isMarketingInquiry ? ['A focused growth diagnosis', 'Clear channel priorities', 'A practical next-step plan'] : ['A focused MVP plan', 'Technical direction', 'A funding-ready narrative']).map((item) => (
              <span key={item}><Check size={16} /> {item}</span>
            ))}
          </div>
          <p className="start-building-note">We usually reply within two business days.</p>
        </motion.header>

        <motion.div className="start-building-card" {...rise(0.12)}>
          {status === 'success' ? (
            <div className="start-building-success">
              <p className="start-building-kicker">Request received</p>
              <h2>
                Thanks — we&apos;ll be in touch.
              </h2>
              <p>We’ll review what you’ve shared and get back to you within two business days.</p>
            </div>
          ) : (
            <form className="start-building-form" onSubmit={handleSubmit}>
              <div className="start-building-honeypot" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>

              <fieldset className="start-building-group start-building-choice">
                <legend>What do you need help with?</legend>
                <div className="start-building-options start-building-types">
                  {INQUIRY_TYPES.map((type) => (
                    <label key={type.value} className="start-building-option">
                      <input type="radio" name="inquiry_type" value={type.value} checked={inquiryType === type.value} onChange={() => setInquiryType(type.value)} disabled={status === 'submitting'} />
                      <span>{type.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="start-building-group">
                <p>01 · About you</p>
                <div className="start-building-row">
                  <label className="start-building-field"><span>Name</span><input type="text" name="name" required minLength={NAME_MIN_LENGTH} maxLength={NAME_MAX_LENGTH} disabled={status === 'submitting'} /></label>
                  <label className="start-building-field"><span>Email</span><input type="email" name="email" required maxLength={EMAIL_MAX_LENGTH} pattern="[^\s@]+@[^\s@]+\.[^\s@]+" title="Enter a valid email address" disabled={status === 'submitting'} /></label>
                </div>
                <label className="start-building-field"><span>WhatsApp number <small>Optional</small></span><input type="tel" name="whatsapp" minLength={PHONE_MIN_LENGTH} maxLength={PHONE_MAX_LENGTH} pattern="\+?[0-9\s\-()]{7,20}" title="Enter a valid phone number" disabled={status === 'submitting'} /></label>
              </div>

              <div className="start-building-group">
                <p>02 · About the business</p>
                <div className="start-building-row">
                  <label className="start-building-field"><span>{isMarketingInquiry ? 'Brand or business name' : 'Startup name'} <small>Optional</small></span><input type="text" name="startup_name" maxLength={STARTUP_NAME_MAX_LENGTH} disabled={status === 'submitting'} /></label>
                  <label className="start-building-field"><span>Stage</span><select key={inquiryType} name="stage" defaultValue="" disabled={status === 'submitting'}><option value="" disabled>Select one</option>{stageOptions.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}</select></label>
                </div>
                <label className="start-building-field"><span>Industry <small>Optional</small></span><input type="text" name="industry" placeholder={isMarketingInquiry ? 'e.g. fashion, nutrition, jewellery' : 'e.g. HR tech, travel, wellness'} maxLength={INDUSTRY_MAX_LENGTH} disabled={status === 'submitting'} /></label>
              </div>

              <div className="start-building-group" key={`questions-${inquiryType}`}>
                <p>03 · {isMarketingInquiry ? 'Your marketing today' : 'Your product today'}</p>
                <span className="start-building-hint">All optional. Answer what you can, and we’ll come better prepared.</span>
                {QUESTIONNAIRES[inquiryType].map((question) => {
                  const fieldName = questionFieldName(inquiryType, question.id);
                  if (question.type === 'text') {
                    return <label key={question.id} className="start-building-field"><span>{question.label}</span><input type="text" name={fieldName} placeholder={question.placeholder} maxLength={question.maxLength} disabled={status === 'submitting'} /></label>;
                  }
                  if (question.type === 'single') {
                    return <label key={question.id} className="start-building-field"><span>{question.label}</span><select name={fieldName} defaultValue="" disabled={status === 'submitting'}><option value="">Select one</option>{question.options.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>;
                  }
                  return (
                    <fieldset key={question.id} className="start-building-choice">
                      <legend>{question.label} <small>Choose any</small></legend>
                      <div className="start-building-options">
                        {question.options.map((option) => (
                          <label key={option} className="start-building-option">
                            <input type="checkbox" name={fieldName} value={option} disabled={status === 'submitting'} />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  );
                })}
              </div>

              <div className="start-building-group">
                <p>04 · {isMarketingInquiry ? 'The growth opportunity' : 'The opportunity'}</p>
                <label className="start-building-field"><span>{isMarketingInquiry ? 'What are you looking to grow?' : 'What are you building?'}</span><textarea name="building_description" rows={4} required minLength={DESCRIPTION_MIN_LENGTH} maxLength={DESCRIPTION_MAX_LENGTH} disabled={status === 'submitting'} /></label>
                <label className="start-building-field"><span>How can we help? <small>Optional</small></span><textarea name="how_can_we_help" rows={3} maxLength={HELP_MAX_LENGTH} defaultValue={serviceHint ? `Interested in: ${serviceHint}` : ''} disabled={status === 'submitting'} /></label>
              </div>

              <div className="start-building-group start-building-upload">
                <p>05 · Supporting material</p>
                <label className="start-building-field"><span>{isMarketingInquiry ? 'Brand deck or brief' : 'Pitch deck'} <small>Optional</small></span><input type="file" name="pitch_deck" accept=".pdf,.ppt,.pptx,.key" disabled={status === 'submitting'} /><span className="start-building-hint">PDF, PowerPoint, or Keynote · up to 20MB</span></label>
              </div>

              {status === 'error' && <p className="start-building-error" role="alert">{errorMsg}</p>}

              <button type="submit" className="start-building-submit" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Sending…' : <>{isMarketingInquiry ? 'Send your growth enquiry' : 'Send your scope request'} <ArrowRight size={18} /></>}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default StartBuildingForm;
