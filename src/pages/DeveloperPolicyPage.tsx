import React from 'react';
import type { PageProps } from './HomePage';
import { Card } from '../components/ui/Card';
import { RevealSection } from '../components/ui/RevealSection';
import { siteConfig } from '../config/siteConfig';
import {
  ShieldCheck,
  GitBranch,
  Lock,
  Sparkles,
  Clock,
  Coins,
  Users,
  Printer,
  ArrowRight,
  FileCode2,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

export const DeveloperPolicyPage: React.FC<PageProps> = ({ onNavigate }) => {
  const effectiveDate = 'October 2026';
  const policyVersion = 'v2.4 - Enterprise Engineering Standard';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10 sm:space-y-12">
      {/* 01. Official Document Header */}
      <RevealSection>
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full tk-badge-amber text-xs font-mono font-bold tracking-wider uppercase">
            <ShieldCheck className="w-3.5 h-3.5 tk-green" />
            <span>STOMS Official Corporate Governance</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-grotesk font-black tk-text tracking-tight uppercase">
            Developer Policy &amp; Engineering Standards
          </h1>

          <p className="tk-text-2 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Authoritative internal engineering standards, intellectual property protection, delivery governance, and professional conduct for all developers and technical contributors at <strong className="tk-text">{siteConfig.company.masterName}</strong>.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs tk-text-2 font-mono">
            <span className="px-3 py-1 rounded-lg tk-pill border border-[var(--border-subtle)]">
              Document Version: <strong className="tk-text">{policyVersion}</strong>
            </span>
            <span className="px-3 py-1 rounded-lg tk-pill border border-[var(--border-subtle)]">
              Effective Date: <strong className="tk-text">{effectiveDate}</strong>
            </span>
            <span className="px-3 py-1 rounded-lg tk-badge-emerald font-bold">
              Executive Seal: Active &amp; Enforced
            </span>
          </div>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-3 print:hidden">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full tk-btn-secondary text-xs font-grotesk font-bold transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4 tk-text-2" />
              <span>Print / Save as PDF</span>
            </button>

            <button
              onClick={() => onNavigate('/developer-registration')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full tk-btn-gold text-xs font-grotesk font-black shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all cursor-pointer"
            >
              <span>Developer Registration Portal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </RevealSection>

      {/* 02. Executive Authorization Callout */}
      <RevealSection delayMs={60}>
        <Card padding="lg" variant="glow" className="border-sky-500/35 space-y-3">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl tk-badge-sky flex items-center justify-center shrink-0">
                <FileCode2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-grotesk font-bold tk-text text-sm sm:text-base">
                  Organizational Hierarchy &amp; Executive Authority
                </h3>
                <p className="text-[13px] tk-text-2">
                  Authorized by <strong className="tk-text">Saumya Chaudhari</strong> (Founder &amp; Chairman — Vision and System Architect)
                </p>
              </div>
            </div>
            <span className="text-[11px] font-mono font-black uppercase tracking-wider px-2.5 py-1 rounded-full tk-badge-sky">
              Mandatory Compliance
            </span>
          </div>
          <p className="text-[13px] sm:text-sm tk-text-2 leading-relaxed pt-1">
            Every software developer, engineer, technical consultant, independent freelancer, and systems partner working on any product under <strong className="tk-text">{siteConfig.company.masterName}</strong> must adhere strictly to the following six binding engineering rules.
          </p>
        </Card>
      </RevealSection>

      {/* 03. The 6 Core Engineering Policies */}
      <div className="space-y-6">
        <RevealSection delayMs={80}>
          <Card padding="lg" variant="hoverable" accent="amber" className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl tk-badge-amber flex items-center justify-center shrink-0">
                  <GitBranch className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold tk-amber uppercase tracking-widest">RULE 01</span>
                  <h2 className="text-lg font-grotesk font-bold tk-text">Project Hierarchy &amp; Architectural Governance</h2>
                </div>
              </div>
              <span className="text-[11px] font-mono tk-muted">Section 1.1</span>
            </div>
            <div className="space-y-2 text-[13px] sm:text-sm tk-text-2 leading-relaxed">
              <p className="font-medium tk-text">
                The Project Manager (PM) assigns all projects and work packages. All developers must strictly follow the approved project structure, coding standards, and dependency hierarchy.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[13px] tk-muted pt-1">
                <li><strong className="tk-text">Single Source of Assignment:</strong> No task or third-party dependency may be introduced without prior written approval.</li>
                <li><strong className="tk-text">Strict Architectural Hierarchy:</strong> Respect repository boundaries, SQLite schema contracts, and approved patterns (MVVM, Clean Architecture).</li>
                <li><strong className="tk-text">Branching &amp; Review Discipline:</strong> Direct commits to <code className="tk-pill tk-sky px-1.5 py-0.5 rounded font-mono text-[11px] border border-[var(--border-subtle)]">main</code> are blocked; every change undergoes peer review.</li>
              </ul>
            </div>
          </Card>
        </RevealSection>

        <RevealSection delayMs={100}>
          <Card padding="lg" variant="hoverable" accent="indigo" className="space-y-4 border-rose-500/35">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--badge-rose-bg)] border border-[var(--badge-rose-border)] tk-rose flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold tk-rose uppercase tracking-widest">RULE 02</span>
                  <h2 className="text-lg font-grotesk font-bold tk-text">Code Confidentiality &amp; Intellectual Property Protection</h2>
                </div>
              </div>
              <span className="text-[11px] font-mono tk-muted">Section 1.2</span>
            </div>
            <div className="space-y-2 text-[13px] sm:text-sm tk-text-2 leading-relaxed">
              <p className="font-medium tk-text">
                Private repositories, proprietary engine designs, internal workflows, and source files must never be shared with unauthorized persons.
              </p>
              <div className="p-3.5 rounded-xl bg-[var(--badge-rose-bg)] border border-[var(--badge-rose-border)] text-[13px] tk-text-2 space-y-1">
                <div className="flex items-center gap-1.5 font-bold tk-rose">
                  <AlertTriangle className="w-4 h-4 tk-rose" />
                  <span>Zero-Leakage &amp; Non-Disclosure Protocol:</span>
                </div>
                <p>
                  All proprietary STOMS engines — BOS E-Way Automation, BNVE Visual Graph System, Zero-Trust LAN KDS, SQLite Protection Vault, and DEV-TOOL authority keys — are 100% company IP.
                </p>
              </div>
            </div>
          </Card>
        </RevealSection>

        <RevealSection delayMs={120}>
          <Card padding="lg" variant="hoverable" accent="sky" className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl tk-badge-sky flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold tk-sky uppercase tracking-widest">RULE 03</span>
                  <h2 className="text-lg font-grotesk font-bold tk-text">AI-Assisted Development Standards</h2>
                </div>
              </div>
              <span className="text-[11px] font-mono tk-muted">Section 1.3</span>
            </div>
            <div className="space-y-2 text-[13px] sm:text-sm tk-text-2 leading-relaxed">
              <p className="font-medium tk-text">
                AI tools are permitted, but developers remain personally responsible for understanding, thoroughly testing, and maintaining architectural correctness for all code.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[13px] tk-muted pt-1">
                <li><strong className="tk-text">Total Developer Ownership:</strong> The committing engineer holds complete responsibility for robustness and correctness.</li>
                <li><strong className="tk-text">No Unverified Dependencies:</strong> Never install unverified libraries without security and license verification.</li>
                <li><strong className="tk-text">Architectural Integrity:</strong> Strict typing contracts and naming standards must always be preserved.</li>
              </ul>
            </div>
          </Card>
        </RevealSection>

        <RevealSection delayMs={140}>
          <Card padding="lg" variant="hoverable" accent="emerald" className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl tk-badge-emerald flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold tk-green uppercase tracking-widest">RULE 04</span>
                  <h2 className="text-lg font-grotesk font-bold tk-text">Seven-Day Testing &amp; Bug Fixing Protocol</h2>
                </div>
              </div>
              <span className="text-[11px] font-mono tk-muted">Section 1.4</span>
            </div>
            <div className="space-y-2 text-[13px] sm:text-sm tk-text-2 leading-relaxed">
              <p className="font-medium tk-text">
                Following milestone completion, a mandatory seven-day QA testing period applies. All verified defects must be resolved within the agreed scope.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[13px] tk-muted pt-1">
                <li><strong className="tk-text">Structured QA Cycle:</strong> Staging testing evaluates edge cases, load performance, and regression stability.</li>
                <li><strong className="tk-text">Mandatory Sign-off:</strong> Releases require QA Lead and Project Manager approval.</li>
              </ul>
            </div>
          </Card>
        </RevealSection>

        <RevealSection delayMs={160}>
          <Card padding="lg" variant="hoverable" accent="amber" className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl tk-badge-amber flex items-center justify-center shrink-0">
                  <Coins className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold tk-amber uppercase tracking-widest">RULE 05</span>
                  <h2 className="text-lg font-grotesk font-bold tk-text">Performance-Based Project Payment Model</h2>
                </div>
              </div>
              <span className="text-[11px] font-mono tk-muted">Section 1.5</span>
            </div>
            <div className="space-y-2 text-[13px] sm:text-sm tk-text-2 leading-relaxed">
              <p className="font-medium tk-text">
                Payment is calculated based on complexity, clean implementation, code quality, delivery speed, and measurable output.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[13px] tk-muted pt-1">
                <li><strong className="tk-text">Transparent Milestones:</strong> Definition of Done (DoD) is documented before work begins.</li>
                <li><strong className="tk-text">Scope Change Governance:</strong> Net-new requests are estimated under a formal scope addendum.</li>
              </ul>
            </div>
          </Card>
        </RevealSection>

        <RevealSection delayMs={180}>
          <Card padding="lg" variant="hoverable" accent="sky" className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl tk-badge-sky flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold tk-sky uppercase tracking-widest">RULE 06</span>
                  <h2 className="text-lg font-grotesk font-bold tk-text">Professional Conduct &amp; Team Culture</h2>
                </div>
              </div>
              <span className="text-[11px] font-mono tk-muted">Section 1.6</span>
            </div>
            <div className="space-y-2 text-[13px] sm:text-sm tk-text-2 leading-relaxed">
              <p className="font-medium tk-text">
                Team members must communicate respectfully and professionally. Harassment, insults, or intentional misconduct trigger immediate disciplinary action.
              </p>
            </div>
          </Card>
        </RevealSection>
      </div>

      {/* 04. Corporate Sign-off & Application Link */}
      <RevealSection delayMs={200}>
        <div className="p-6 sm:p-8 rounded-3xl tk-surface border border-[var(--accent-border)] tk-text space-y-4 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl backdrop-blur-xl">
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 tk-amber text-xs font-mono font-bold uppercase tracking-wider mb-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Ready to Work with STOMS?</span>
            </div>
            <h3 className="text-xl font-grotesk font-bold tk-text">Developer Onboarding &amp; Registration</h3>
            <p className="text-[13px] tk-text-2 max-w-md mt-1">
              Are you a skilled developer or engineer who thrives under clean architecture? Register your profile today.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/developer-registration')}
            className="shrink-0 flex items-center gap-2 px-6 py-3 rounded-full tk-btn-gold font-grotesk font-black text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(245,158,11,0.3)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <span>Open Application Form ➜</span>
          </button>
        </div>
      </RevealSection>
    </div>
  );
};
