import React, { useState } from 'react';
import type { PageProps } from './HomePage';
import { Card } from '../components/ui/Card';
import { RevealSection } from '../components/ui/RevealSection';
import { siteConfig } from '../config/siteConfig';
import {
  CheckCircle2,
  Send,
  Sparkles,
  Code2,
  FileText,
  ShieldCheck,
  ExternalLink,
  MessageCircle,
  Copy,
  Check,
} from 'lucide-react';

export const DeveloperRegistrationPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: 'Full-Stack Web (React & TypeScript)',
    experience: '1-3 Years (Mid Developer)',
    githubUrl: '',
    portfolioUrl: '',
    techStack: 'React, TypeScript, Tailwind CSS, Vite, Node.js',
    commitment: 'Project-Based Freelance Contract',
    message: '',
    agreedToPolicy: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreedToPolicy) {
      alert('Please read and agree to the STOMS Developer Policy before submitting.');
      return;
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newRefId = `STOMS-DEV-2026-${randomNum}`;
    setRefId(newRefId);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getWhatsAppMessage = () => {
    const text =
      `*STOMS Developer Registration Inquiry*\n\n` +
      `*Ref ID:* ${refId}\n` +
      `*Name:* ${formData.fullName}\n` +
      `*Role:* ${formData.role}\n` +
      `*Experience:* ${formData.experience}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Email:* ${formData.email}\n` +
      `*GitHub:* ${formData.githubUrl || 'N/A'}\n` +
      `*Commitment:* ${formData.commitment}\n` +
      `*Skills:* ${formData.techStack}\n\n` +
      `_I have agreed to follow the STOMS Engineering & IP Policy._`;
    return encodeURIComponent(text);
  };

  const handleCopyRef = () => {
    navigator.clipboard.writeText(refId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] tk-surface focus:border-[var(--accent-amber)] focus:ring-2 focus:ring-[var(--accent-soft)] text-xs sm:text-sm tk-text placeholder:text-[var(--text-muted)] transition-all outline-none';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10 sm:space-y-12">
      {/* 01. Page Header */}
      <RevealSection>
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full tk-badge-emerald text-xs font-mono font-bold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 tk-green" />
            <span>STOMS Engineering Talent Portal</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-grotesk font-black tk-text tracking-tight uppercase">
            Developer Registration &amp; Work Inquiries
          </h1>

          <p className="tk-text-2 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Join the engineering team behind <strong className="tk-text">{siteConfig.company.masterName}</strong>. Apply for project-based development contracts, C# desktop engineering, React frontend systems, and software QA architecture.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs">
            <span className="tk-muted font-medium">Looking for our internal code rules?</span>
            <button
              onClick={() => onNavigate('/developer-policy')}
              className="tk-amber font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Read STOMS Developer Policy</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      </RevealSection>

      {/* 02. Success Confirmation View */}
      {submitted ? (
        <Card padding="lg" variant="glow" className="border-emerald-500/40 space-y-6 text-center p-8 sm:p-12">
          <div className="w-16 h-16 rounded-2xl tk-btn-emerald flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.35)]">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-grotesk font-black tk-text">
              Registration Received Successfully!
            </h2>
            <p className="text-sm tk-text-2 max-w-md mx-auto">
              Your technical profile has been logged in the STOMS developer intake registry.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl tk-pill border border-emerald-500/35">
            <span className="text-xs tk-muted font-medium">Application Reference ID:</span>
            <span className="font-mono font-black text-sm tk-green">{refId}</span>
            <button
              onClick={handleCopyRef}
              className="p-1 rounded tk-muted hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              title="Copy ID"
            >
              {copied ? <Check className="w-4 h-4 tk-green" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          <div className="p-6 rounded-2xl tk-pill border border-emerald-500/30 max-w-lg mx-auto text-left space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold tk-green uppercase tracking-wider">
              <MessageCircle className="w-4 h-4 tk-green" />
              <span>Priority Direct Contact with Chairman:</span>
            </div>
            <p className="text-[13px] tk-text-2 leading-relaxed">
              For fastest project onboarding and contract discussion, send your registration summary directly to Chairman <strong className="tk-text">Saumya Chaudhari</strong> on official WhatsApp:
            </p>

            <a
              href={`https://wa.me/917862930700?text=${getWhatsAppMessage()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full tk-btn-emerald font-grotesk font-black text-xs uppercase tracking-wider shadow-lg hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Summary on WhatsApp (+91 78629 30700) ➜</span>
            </a>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs">
            <button
              onClick={() => setSubmitted(false)}
              className="tk-text-2 hover:text-[var(--text-primary)] font-semibold underline cursor-pointer"
            >
              Submit Another Inquiry
            </button>
            <span className="tk-muted">•</span>
            <button
              onClick={() => onNavigate('/developer-policy')}
              className="tk-text-2 hover:text-[var(--text-primary)] font-semibold underline cursor-pointer"
            >
              View Engineering Policy
            </button>
          </div>
        </Card>
      ) : (
        /* 03. Registration Form */
        <RevealSection delayMs={60}>
          <Card padding="lg" variant="hoverable" accent="amber">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-[var(--border-subtle)] pb-4">
                <h2 className="text-xl font-grotesk font-bold tk-text flex items-center gap-2">
                  <Code2 className="w-5 h-5 tk-amber" />
                  <span>Developer Profile &amp; Project Inquiry</span>
                </h2>
                <p className="text-[13px] tk-muted mt-1">
                  Please provide accurate details so our Project Manager can evaluate project fit.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold tk-text-2 uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold tk-text-2 uppercase tracking-wider mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold tk-text-2 uppercase tracking-wider mb-1.5">
                    WhatsApp Contact Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold tk-text-2 uppercase tracking-wider mb-1.5">
                    Primary Domain / Role *
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="Full-Stack Web (React & TypeScript)">Full-Stack Web (React &amp; TypeScript)</option>
                    <option value="Desktop .NET & C# WPF Engineer">Desktop .NET &amp; C# WPF Engineer</option>
                    <option value="Frontend & Three.js 3D Creative Engineer">Frontend &amp; Three.js 3D Creative Engineer</option>
                    <option value="Database & Systems Architect (SQLite / API)">Database &amp; Systems Architect (SQLite / API)</option>
                    <option value="Quality Assurance (QA) & Security Tester">Quality Assurance (QA) &amp; Security Tester</option>
                    <option value="UI/UX Product & Interaction Designer">UI/UX Product &amp; Interaction Designer</option>
                    <option value="AI Integration & Automation Specialist">AI Integration &amp; Automation Specialist</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold tk-text-2 uppercase tracking-wider mb-1.5">
                    Experience Level *
                  </label>
                  <select
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="Fresh Talent / Student (< 1 Year)">Fresh Talent / Student (&lt; 1 Year)</option>
                    <option value="1-3 Years (Mid Developer)">1-3 Years (Mid Developer)</option>
                    <option value="3-5 Years (Senior Engineer)">3-5 Years (Senior Engineer)</option>
                    <option value="5+ Years (Lead / Principal Architect)">5+ Years (Lead / Principal Architect)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold tk-text-2 uppercase tracking-wider mb-1.5">
                    Engagement Model *
                  </label>
                  <select
                    value={formData.commitment}
                    onChange={(e) => setFormData({ ...formData, commitment: e.target.value })}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="Project-Based Freelance Contract">Project-Based Freelance Contract</option>
                    <option value="Milestone-Based Fixed Deliverable">Milestone-Based Fixed Deliverable</option>
                    <option value="Long-term Technical Retainer">Long-term Technical Retainer</option>
                    <option value="Full-Time Engineering Role">Full-Time Engineering Role</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold tk-text-2 uppercase tracking-wider mb-1.5">
                    GitHub Profile URL *
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://github.com/your-username"
                    value={formData.githubUrl}
                    onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold tk-text-2 uppercase tracking-wider mb-1.5">
                    Portfolio / Live Project Link (Optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://yourportfolio.com"
                    value={formData.portfolioUrl}
                    onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold tk-text-2 uppercase tracking-wider mb-1.5">
                  Primary Technologies &amp; Superpowers *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. C#, WPF, SQLite, React, Three.js, TypeScript, Docker"
                  value={formData.techStack}
                  onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold tk-text-2 uppercase tracking-wider mb-1.5">
                  Why do you want to build with STOMS? (Brief Note)
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about the most complex problem you have solved or what projects excite you..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="p-4 rounded-xl tk-pill border border-[var(--border-subtle)] space-y-2">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    required
                    checked={formData.agreedToPolicy}
                    onChange={(e) => setFormData({ ...formData, agreedToPolicy: e.target.checked })}
                    className="mt-1 w-4 h-4 rounded accent-amber-500 cursor-pointer"
                  />
                  <span className="text-[13px] tk-text-2 leading-relaxed">
                    I confirm that I have reviewed the{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('/developer-policy')}
                      className="tk-amber font-bold hover:underline"
                    >
                      STOMS Developer Policy &amp; Engineering Rules
                    </button>
                    . I agree to adhere to strict code confidentiality, 7-day QA testing SLAs, and non-disclosure standards.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-full tk-btn-gold font-grotesk font-black text-sm tracking-wider uppercase shadow-[0_0_25px_rgba(245,158,11,0.35)] hover:scale-[1.01] active:scale-95 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Developer Registration &amp; Inquiry</span>
              </button>
            </form>
          </Card>
        </RevealSection>
      )}

      {/* 04. Policy Summary Teaser Box */}
      <RevealSection delayMs={120}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[13px] tk-text-2">
          <Card variant="hoverable" accent="emerald" padding="sm" className="space-y-1.5">
            <div className="font-grotesk font-bold tk-text flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 tk-green" />
              <span>Strict IP Protection</span>
            </div>
            <p className="text-[13px] tk-muted">
              Air-gapped relational SQLite code, BOS engines, and internal repos are proprietary company IP.
            </p>
          </Card>

          <Card variant="hoverable" accent="amber" padding="sm" className="space-y-1.5">
            <div className="font-grotesk font-bold tk-text flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 tk-amber" />
              <span>Verified AI Standards</span>
            </div>
            <p className="text-[13px] tk-muted">
              AI-assisted code allowed with full developer testing, security verification, and clean architecture.
            </p>
          </Card>

          <Card variant="hoverable" accent="sky" padding="sm" className="space-y-1.5">
            <div className="font-grotesk font-bold tk-text flex items-center gap-1.5">
              <FileText className="w-4 h-4 tk-sky" />
              <span>7-Day Testing SLA</span>
            </div>
            <p className="text-[13px] tk-muted">
              Dedicated QA review cycle with transparent defect fixing prior to production deployment.
            </p>
          </Card>
        </div>
      </RevealSection>
    </div>
  );
};
