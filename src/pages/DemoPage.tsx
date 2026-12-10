import React, { useState } from 'react';
import type { PageProps } from './HomePage';
import { ShieldAlert, ArrowRight, ArrowLeft, Sparkles, Monitor, Image as ImageIcon } from 'lucide-react';
import { SignaturesSoftwareSimulator } from '../components/demo/SignaturesSoftwareSimulator';

export const DemoPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [viewMode, setViewMode] = useState<'simulator' | 'gallery'>('simulator');
  const [galleryTab, setGalleryTab] = useState<'dashboard' | 'billing' | 'catalog' | 'reports'>('billing');

  return (
    <div className="theme-light-page-scope max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 tk-text transition-colors duration-300">
      {/* Top Breadcrumb & Back to 3D Studio Button */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
        <button
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full tk-btn-secondary text-xs font-grotesk font-semibold shadow-xs transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 tk-sky" />
          <span>Back to S TOM’S 3D Studio</span>
        </button>

        <div className="flex items-center gap-3 text-xs font-mono tk-muted">
          <span className="flex items-center gap-1.5 tk-green font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
            <span>LIVE SANDBOX ACTIVE</span>
          </span>
          <span className="hidden sm:inline tk-muted" aria-hidden="true">•</span>
          <span className="hidden sm:inline tk-text-2">0ms SQLite Latency</span>
        </div>
      </div>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full tk-badge-sky text-xs font-mono font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 tk-sky" />
          <span>Interactive In-Browser Experience</span>
        </span>

        <h1 className="text-3xl sm:text-5xl font-grotesk font-black tk-text tracking-tight uppercase">
          Try SIGNATURES BILL <span className="tk-sky">Live</span>
        </h1>

        <p className="tk-text-2 text-sm sm:text-base leading-relaxed">
          No installation needed. Click items, create a test GST bill, calculate taxes, and print an official invoice right inside your browser!
        </p>

        {/* Mode Switcher: Live Simulator vs High-Res Screenshots */}
        <div className="flex flex-col sm:inline-flex sm:flex-row p-1.5 rounded-2xl sm:rounded-full tk-pill border border-[var(--border-subtle)] w-full sm:w-auto gap-1">
          <button
            onClick={() => setViewMode('simulator')}
            className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl sm:rounded-full text-xs font-grotesk font-bold transition-all cursor-pointer ${
              viewMode === 'simulator'
                ? 'tk-btn-primary shadow-md'
                : 'tk-muted hover:tk-text'
            }`}
          >
            <Monitor className="w-4 h-4" />
            <span>⚡ Live Interactive Simulator</span>
          </button>
          <button
            onClick={() => setViewMode('gallery')}
            className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl sm:rounded-full text-xs font-grotesk font-bold transition-all cursor-pointer ${
              viewMode === 'gallery'
                ? 'tk-btn-primary shadow-md'
                : 'tk-muted hover:tk-text'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Screenshots Gallery</span>
          </button>
        </div>
      </div>

      {/* Safety & Integrity Callout */}
      <div className="max-w-4xl mx-auto px-4 py-3 rounded-2xl tk-badge-sky text-[13px] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="w-4 h-4 tk-sky shrink-0" />
          <span className="tk-text-2">
            <strong className="tk-text">100% Safe Sandbox:</strong> Demonstrates real offline billing speed and tax calculations using synthetic data.
          </span>
        </div>
        <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full tk-badge-sky text-[11px] font-bold font-mono shrink-0">
          OFFLINE SQLITE ENGINE
        </span>
      </div>

      {/* VIEW 1: LIVE INTERACTIVE SIMULATOR (100% Intact & Untouched) */}
      {viewMode === 'simulator' && (
        <div className="max-w-6xl mx-auto simulator-scope w-full overflow-x-auto rounded-2xl border border-[var(--border-subtle)] shadow-[0_20px_50px_rgba(15,23,42,0.08)] bg-white">
          <SignaturesSoftwareSimulator />
        </div>
      )}

      {/* VIEW 2: STATIC SCREENSHOTS GALLERY */}
      {viewMode === 'gallery' && (
        <div className="max-w-5xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl sm:rounded-full tk-pill border border-[var(--border-subtle)] w-full sm:w-fit mx-auto">
            {[
              { id: 'billing', label: 'Sales Billing' },
              { id: 'dashboard', label: 'Dashboard Overview' },
              { id: 'catalog', label: 'PDF Catalog Studio' },
              { id: 'reports', label: 'Reports Hub' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setGalleryTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl sm:rounded-full text-xs font-grotesk font-bold transition-all cursor-pointer ${
                  galleryTab === tab.id
                    ? 'tk-surface tk-sky shadow-sm border border-[var(--border-subtle)]'
                    : 'tk-muted hover:tk-text'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative rounded-2xl p-3 sm:p-4 tk-surface border border-[var(--border-subtle)] shadow-elevated overflow-hidden">
            {galleryTab === 'billing' && (
              <div className="space-y-3">
                <div className="rounded-xl overflow-hidden tk-surface border border-[var(--border-subtle)] shadow-sm">
                  <img
                    src="/assets/desktop-sales-invoice.png"
                    alt="Sales Invoice Entry Preview"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="p-3.5 tk-surface rounded-xl text-[13px] tk-text-2 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                  <span>Displaying: GST Sales Invoice creation with HSN, line item discounts, and tax computation.</span>
                  <span className="tk-sky font-mono font-bold">Invoice Module</span>
                </div>
              </div>
            )}

            {galleryTab === 'dashboard' && (
              <div className="space-y-3">
                <div className="rounded-xl overflow-hidden tk-surface border border-[var(--border-subtle)] shadow-sm">
                  <img
                    src="/assets/desktop-dashboard-light.png"
                    alt="Interactive Dashboard Preview"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="p-3.5 tk-surface rounded-xl text-[13px] tk-text-2 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                  <span>Displaying: Unified Dashboard KPI cards, recent sales, and low stock warnings.</span>
                  <span className="tk-sky font-mono font-bold">KPI Overview</span>
                </div>
              </div>
            )}

            {galleryTab === 'catalog' && (
              <div className="space-y-3">
                <div className="rounded-xl overflow-hidden tk-surface border border-[var(--border-subtle)] shadow-sm">
                  <img
                    src="/assets/desktop-catalog-builder.png"
                    alt="PDF Catalog Studio Preview"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="p-3.5 tk-surface rounded-xl text-[13px] tk-text-2 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                  <span>Displaying: Luxury PDF catalog builder with Coffee Brown luxury theme and live PDF preview.</span>
                  <span className="tk-rose font-mono font-bold">Catalog Studio</span>
                </div>
              </div>
            )}

            {galleryTab === 'reports' && (
              <div className="space-y-3">
                <div className="rounded-xl overflow-hidden tk-surface border border-[var(--border-subtle)] shadow-sm">
                  <img
                    src="/assets/desktop-reports-hub.png"
                    alt="Reports Hub Preview"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="p-3.5 tk-surface rounded-xl text-[13px] tk-text-2 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                  <span>Displaying: 6 Business reports (Sales, Purchase, Stock, Outstanding, Product Sales, Payment).</span>
                  <span className="tk-green font-mono font-bold">Reports Hub</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Next Step Conversion Call-to-Action */}
      <div className="max-w-2xl mx-auto text-center space-y-4 pt-6">
        <h3 className="text-xl sm:text-2xl font-grotesk font-bold tk-text">
          Experience the Full Power on Windows
        </h3>
        <p className="text-[13px] sm:text-sm tk-text-2">
          Download the official Windows desktop software and companion Android app with 35 days of free unrestricted access. No credit card required.
        </p>
        <button
          onClick={() => onNavigate('/download')}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full tk-btn-primary font-grotesk font-bold text-sm shadow-lg shadow-sky-600/25 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
        >
          <span>Download 35-Day Free Trial</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
