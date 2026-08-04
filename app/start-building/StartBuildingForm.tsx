'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Pill from '../../components/ui/Pill';
import '../../components/ui/Button.css';
import './StartBuildingForm.css';

const STAGE_OPTIONS = [
  { value: 'idea', label: 'Idea' },
  { value: 'mvp', label: 'MVP' },
  { value: 'launched', label: 'Launched' },
  { value: 'scaling', label: 'Scaling' },
];

const ALLOWED_DECK_TYPES = [
  'application/pdf',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
];
const MAX_DECK_SIZE_BYTES = 25 * 1024 * 1024;

const API_URL = process.env.NEXT_PUBLIC_INQUIRY_API_URL ?? '';

const StartBuildingForm: React.FC = () => {
  const searchParams = useSearchParams();
  const source = searchParams.get('ref') ?? 'start_building_page';
  const serviceHint = searchParams.get('service');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: hidden field real visitors never fill.
    if (data.get('website')) {
      setStatus('success');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      let pitchDeckKey: string | null = null;
      const file = data.get('pitch_deck') as File | null;

      if (file && file.size > 0) {
        if (!ALLOWED_DECK_TYPES.includes(file.type)) {
          throw new Error('Pitch deck must be a PDF, PPT, or PPTX file.');
        }
        if (file.size > MAX_DECK_SIZE_BYTES) {
          throw new Error('Pitch deck must be under 25MB.');
        }

        const urlRes = await fetch(`${API_URL}/inbound/pitch-deck-upload-url`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ filename: file.name, content_type: file.type }),
        });
        if (!urlRes.ok) throw new Error('Could not prepare the file upload.');
        const { upload_url, file_key } = await urlRes.json();

        const putRes = await fetch(upload_url, {
          method: 'PUT',
          headers: { 'Content-Type': file.type },
          body: file,
        });
        if (!putRes.ok) throw new Error('The pitch deck failed to upload.');
        pitchDeckKey = file_key;
      }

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
          building_description: data.get('building_description') || null,
          pitch_deck_key: pitchDeckKey,
          how_can_we_help: data.get('how_can_we_help') || null,
          source,
        }),
      });

      if (!res.ok) throw new Error('Submission failed');

      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong — try again, or email us directly.');
    }
  };

  return (
    <section className="start-building-section">
      <div className="container">
        <div className="start-building-header">
          <Pill>Start Building</Pill>
          <h1 className="section-title">Tell us what you&apos;re building.</h1>
          <p className="section-subtitle">
            One working session on your idea. You leave with a written MVP scope and a build estimate — yours to
            keep, whether or not we end up working together.
          </p>
        </div>

        <div className="start-building-card">
          {status === 'success' ? (
            <div className="start-building-success">
              <h2 className="section-title" style={{ fontSize: '1.75rem' }}>
                Thanks — we&apos;ll be in touch.
              </h2>
              <p className="section-subtitle">We usually reply within a couple of business days.</p>
            </div>
          ) : (
            <form className="start-building-form" onSubmit={handleSubmit}>
              <div className="start-building-honeypot" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="start-building-row">
                <label className="start-building-field">
                  <span>Name</span>
                  <input type="text" name="name" required />
                </label>
                <label className="start-building-field">
                  <span>Email</span>
                  <input type="email" name="email" required />
                </label>
              </div>

              <div className="start-building-row">
                <label className="start-building-field">
                  <span>WhatsApp number</span>
                  <input type="tel" name="whatsapp" placeholder="Optional" />
                </label>
                <label className="start-building-field">
                  <span>Startup name</span>
                  <input type="text" name="startup_name" placeholder="Optional" />
                </label>
              </div>

              <div className="start-building-row">
                <label className="start-building-field">
                  <span>Stage</span>
                  <select name="stage" defaultValue="">
                    <option value="" disabled>
                      Select one
                    </option>
                    {STAGE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="start-building-field">
                  <span>Industry</span>
                  <input type="text" name="industry" placeholder="e.g. HR tech, travel, wellness" />
                </label>
              </div>

              <label className="start-building-field">
                <span>What are you building?</span>
                <textarea name="building_description" rows={4} required />
              </label>

              <label className="start-building-field">
                <span>Pitch deck</span>
                <input type="file" name="pitch_deck" accept=".pdf,.ppt,.pptx" />
                <span className="start-building-hint">Optional — PDF or PowerPoint, up to 25MB.</span>
              </label>

              <label className="start-building-field">
                <span>How can we help?</span>
                <textarea
                  name="how_can_we_help"
                  rows={3}
                  defaultValue={serviceHint ? `Interested in: ${serviceHint}` : ''}
                />
              </label>

              {status === 'error' && <p className="start-building-error">{errorMsg}</p>}

              <button type="submit" className="ui-btn ui-btn-primary" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Sending…' : 'Send'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default StartBuildingForm;
