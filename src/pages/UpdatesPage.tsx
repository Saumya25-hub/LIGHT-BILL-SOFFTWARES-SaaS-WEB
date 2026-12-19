import React, { useMemo, useState } from 'react';
import {
  Search,
  Wrench,
  Cpu,
  Link2,
  MessageSquareHeart,
  Download,
  ArrowRight,
  CheckCircle2,
  Package,
} from 'lucide-react';
import { PATCH_KIND_META, PATCH_RELEASES, type PatchKind } from '../data/patchNotes';

interface UpdatesPageProps {
  onNavigate: (path: string) => void;
  heroTheme?: 'day' | 'night';
}

type FilterMode = 'ALL' | PatchKind | 'FEEDBACK';

export const UpdatesPage: React.FC<UpdatesPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<FilterMode>('ALL');
  const [query, setQuery] = useState('');

  const totals = useMemo(() => {
    const allItems = PATCH_RELEASES.flatMap((r) => r.items);
    return {
      releases: PATCH_RELEASES.length,
      engines: allItems.filter((i) => i.kind === 'ENGINE').length,
      gears: allItems.filter((i) => i.kind === 'GEAR').length,
      chains: allItems.filter((i) => i.kind === 'CHAINS').length,
      feedback: allItems.filter((i) => i.userFeedback).length,
    };
  }, []);

  const filteredReleases = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PATCH_RELEASES.map((release) => {
      const matchedItems = release.items.filter((item) => {
        const matchesKind =
          filter === 'ALL'
            ? true
            : filter === 'FEEDBACK'
            ? Boolean(item.userFeedback)
            : item.kind === filter;

        const matchesQuery =
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.detail.toLowerCase().includes(q) ||
          item.area.toLowerCase().includes(q) ||
          (item.refTag?.toLowerCase().includes(q) ?? false);

        return matchesKind && matchesQuery;
      });

      return { ...release, items: matchedItems };
    }).filter((release) => release.items.length > 0);
  }, [filter, query]);

  const kindIcon = (kind: PatchKind) => {
    if (kind === 'ENGINE') return <Cpu className="w-3.5 h-3.5" />;
    if (kind === 'GEAR') return <Wrench className="w-3.5 h-3.5" />;
    return <Link2 className="w-3.5 h-3.5" />;
  };

  return (
    <div className="theme-light-page-scope min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Hero */}
        <section className="tk-surface border border-[var(--border-strong)] rounded-3xl p-7 sm:p-10 shadow-sm">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full tk-badge-green text-xs font-semibold mb-4">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Transparent Patch Log • Real User Feedback Shipped</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tk-text tracking-tight">
            SBV1 Patch List &amp; Updates
          </h1>
          <p className="mt-3 text-sm sm:text-base tk-text-2 max-w-2xl leading-relaxed">
            Every major upgrade, new module, and real-world bug fix shipped across Retail POS,
            Restaurant &amp; Hotel OS, Pharma ERP, ATMS Security, and LAN Networking — organized into
            our <strong>Engine</strong>, <strong>Gear</strong>, and <strong>Chains</strong> system.
          </p>

          {/* Legend: Engine / Gear / Chains */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-7">
            {(['ENGINE', 'GEAR', 'CHAINS'] as PatchKind[]).map((kind) => {
              const meta = PATCH_KIND_META[kind];
              return (
                <div
                  key={kind}
                  className="tk-pill border border-[var(--border-subtle)] rounded-2xl p-4"
                >
                  <div
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${meta.badgeClass}`}
                  >
                    {kindIcon(kind)}
                    <span>{meta.label}</span>
                  </div>
                  <p className="mt-2 text-xs tk-muted leading-relaxed">{meta.shortDesc}</p>
                </div>
              );
            })}
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-7">
            {[
              { label: 'Releases', value: totals.releases },
              { label: 'Engines', value: totals.engines },
              { label: 'Gears', value: totals.gears },
              { label: 'Chains', value: totals.chains },
              { label: 'User Fixes', value: totals.feedback },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[var(--border-subtle)] px-4 py-3 text-center tk-pill"
              >
                <div className="font-display text-2xl font-extrabold tk-text">{stat.value}</div>
                <div className="text-[11px] font-semibold tk-muted uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Filter & Search Bar */}
        <section className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'ALL', label: 'All Updates' },
                { id: 'ENGINE', label: 'ENGINE' },
                { id: 'GEAR', label: 'GEAR' },
                { id: 'CHAINS', label: 'CHAINS' },
                { id: 'FEEDBACK', label: 'User Feedback Fixed' },
              ] as { id: FilterMode; label: string }[]
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                    active
                      ? 'tk-btn-primary border-transparent shadow-xs'
                      : 'tk-surface tk-text-2 border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 tk-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search fixes, modules, tags..."
              className="w-full pl-10 pr-4 py-2 rounded-full text-xs tk-surface tk-text border border-[var(--border-subtle)] focus:outline-none focus:border-[var(--accent-amber)]"
            />
          </div>
        </section>

        {/* Releases Timeline */}
        <section className="space-y-8">
          {filteredReleases.length === 0 ? (
            <div className="tk-surface border border-[var(--border-subtle)] rounded-3xl p-10 text-center">
              <Package className="w-8 h-8 tk-muted mx-auto mb-2" />
              <p className="text-sm font-semibold tk-text">No patch entries match your filter.</p>
              <button
                onClick={() => {
                  setFilter('ALL');
                  setQuery('');
                }}
                className="mt-3 text-xs font-bold tk-sky hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredReleases.map((release) => (
              <article
                key={release.version}
                className="tk-surface border border-[var(--border-strong)] rounded-3xl p-6 sm:p-8 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 border-b border-[var(--border-subtle)]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-display text-2xl font-extrabold tk-text">
                        {release.version}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          release.status === 'LATEST' ? 'tk-badge-green' : 'tk-badge-sky'
                        }`}
                      >
                        {release.status}
                      </span>
                      <span className="text-xs font-medium tk-muted">{release.date}</span>
                    </div>
                    <h2 className="mt-1 text-base sm:text-lg font-bold tk-text-2">
                      {release.codename}
                    </h2>
                  </div>
                  <div className="text-xs font-semibold tk-muted shrink-0">
                    {release.items.length} updates
                  </div>
                </div>

                <p className="mt-4 text-xs sm:text-sm tk-text-2 leading-relaxed">
                  {release.summary}
                </p>

                <div className="mt-6 space-y-3">
                  {release.items.map((item, idx) => {
                    const meta = PATCH_KIND_META[item.kind];
                    return (
                      <div
                        key={`${release.version}-${idx}`}
                        className="tk-pill border border-[var(--border-subtle)] rounded-2xl p-4 flex flex-col gap-2"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${meta.badgeClass}`}
                          >
                            {kindIcon(item.kind)}
                            <span>{meta.label}</span>
                          </span>
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full border border-[var(--border-subtle)] tk-text-2">
                            {item.area}
                          </span>
                          {item.refTag && (
                            <span className="text-[10.5px] font-mono tk-muted">{item.refTag}</span>
                          )}
                          {item.userFeedback && (
                            <span className="inline-flex items-center gap-1 text-[10.5px] font-bold px-2 py-0.5 rounded-full tk-badge-green">
                              <MessageSquareHeart className="w-3 h-3" />
                              User Feedback Fixed
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm font-bold tk-text">{item.title}</h3>
                        <p className="text-xs tk-muted leading-relaxed">{item.detail}</p>
                      </div>
                    );
                  })}
                </div>
              </article>
            ))
          )}
        </section>

        {/* Bottom CTA */}
        <section className="tk-surface border border-[var(--border-strong)] rounded-3xl p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h3 className="font-display text-xl font-extrabold tk-text">
              Spotted a bug or need a feature?
            </h3>
            <p className="mt-1 text-xs sm:text-sm tk-muted">
              We review real shopkeeper reports and ship verified fixes directly in the next patch.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => {
                onNavigate('/download');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="tk-btn-primary px-5 py-2.5 rounded-full text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download Latest
            </button>
            <button
              onClick={() => {
                onNavigate('/support');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="tk-pill border border-[var(--border-strong)] px-5 py-2.5 rounded-full text-xs font-bold tk-text inline-flex items-center gap-1.5 cursor-pointer"
            >
              Report an Issue
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
