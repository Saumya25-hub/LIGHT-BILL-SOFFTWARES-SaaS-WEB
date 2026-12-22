export type PatchKind = 'ENGINE' | 'GEAR' | 'CHAINS';

export interface PatchItem {
  kind: PatchKind;
  title: string;
  detail: string;
  area: 'Retail POS' | 'Restaurant' | 'Pharma' | 'ATMS / Security' | 'Networking' | 'Accounts / Banking' | 'Build / Core';
  userFeedback?: boolean;
  refTag?: string;
}

export interface PatchRelease {
  version: string;
  codename: string;
  date: string;
  status: 'LATEST' | 'STABLE' | 'FOUNDATION';
  summary: string;
  items: PatchItem[];
}

export const PATCH_KIND_META: Record<
  PatchKind,
  { label: string; shortDesc: string; badgeClass: string }
> = {
  ENGINE: {
    label: 'ENGINE',
    shortDesc: 'Core architecture, new business verticals & networking/security engines',
    badgeClass: 'tk-badge-amber',
  },
  GEAR: {
    label: 'GEAR',
    shortDesc: 'New modules, consoles, sync subsystems & workflow capabilities',
    badgeClass: 'tk-badge-sky',
  },
  CHAINS: {
    label: 'CHAINS',
    shortDesc: 'User-reported bug fixes, reliability patches & daily polish',
    badgeClass: 'tk-badge-green',
  },
};

export const PATCH_RELEASES: PatchRelease[] = [
  {
    version: 'v7.5.1',
    codename: 'BSMS Bank Statement & BRS Reconciliation Engine',
    date: 'Dec 2026',
    status: 'LATEST',
    summary:
      'Introduced the complete 5-phase Bank Statement Management System (BSMS) with universal CSV/Excel/PDF import, running-balance verification, Green/Yellow/Red auto-matching, 1-click P2PS resolution, BRS PDF/Excel export, and period lock/reopen controls.',
    items: [
      {
        kind: 'ENGINE',
        title: 'BSMS Universal Bank Statement Importer (CSV, Excel & PDF)',
        detail:
          'Added full bank statement parsing across CSV/delimiter-detected files, Excel workbooks (with .xls guard & preview polish), and PDF bank statements with automatic running-balance verification.',
        area: 'Accounts / Banking',
        refTag: 'BSMS-P1/P5',
      },
      {
        kind: 'GEAR',
        title: 'Green / Yellow / Red Auto-Match & 1-Click Confirm Engine',
        detail:
          'Automatically classifies imported bank lines against book entries as Green (exact match), Yellow (review match), or Red (unmatched) with fast 1-click confirmation.',
        area: 'Accounts / Banking',
        refTag: 'BSMS-P2',
      },
      {
        kind: 'GEAR',
        title: 'Red Entry 1-Click Resolve, P2PS Sync & Party Alias Learning',
        detail:
          'Resolve unmatched bank lines directly into Receipts/Payments (P2PS synced), extract reusable party aliases from narration text, and manage entries with bulk actions and undo.',
        area: 'Accounts / Banking',
        refTag: 'BSMS-P3',
      },
      {
        kind: 'GEAR',
        title: 'BRS Report, PDF/Excel Export, Lock/Reopen & Ledger Ticks',
        detail:
          'Generates full Bank Reconciliation Statements (BRS) with PDF & Excel export, reconciliation period lock/reopen workflows, and verified ledger reconciliation ticks.',
        area: 'Accounts / Banking',
        refTag: 'BSMS-P4',
      },
    ],
  },
  {
    version: 'v7.5.0',
    codename: 'Universal ATMS, Clean PDF Reports & Pharma Field Guide',
    date: 'Dec 2026',
    status: 'STABLE',
    summary:
      'Added a universal ATMS Security tab in Settings for every business profile, rebuilt the generic PDF report renderer to eliminate all column overlaps, fixed GST KPI summary card mapping, added batch stock rate fallback, and launched the trilingual Pharma Field Guide & Play Demo.',
    items: [
      {
        kind: 'GEAR',
        title: 'Universal ATMS Security Tab in Settings (Any Business Profile)',
        detail:
          'Added Settings → ATMS Security right beside Party & Product Utilities so Trader, Retail, Pharma, Restaurant, Textile, or Service firms can toggle multi-staff login ON/OFF per company, pick idle auto-lock presets, view live staff/audit counts, and open the full ATMS Portal without losing history.',
        area: 'ATMS / Security',
        userFeedback: true,
        refTag: 'ATMS-SETTINGS',
      },
      {
        kind: 'CHAINS',
        title: 'Eliminated PDF Report Overlaps & Fixed GST Summary Card Mapping',
        detail:
          'Rebuilt ReportExporter with proportional column widths, word/token wrapping, dynamic row heights, and clean cell borders for Stock Valuation, Purchase, Outstanding & Payment PDFs. Fixed swapped summary KPI mappings where Pending Balance was printed as Total GST, added batch weighted-average cost fallback when product master PurchaseRate is 0, and widened all 7 Pharma register grids.',
        area: 'Build / Core',
        userFeedback: true,
        refTag: 'REPORTS-PDF',
      },
      {
        kind: 'GEAR',
        title: 'Pharma Trilingual Field Guide (EN / Hinglish / Hindi) & Play Demo',
        detail:
          'Added an interactive ? Guide & Demo window inside Pharma Add/Edit Product explaining Schedule H/H1/C/C1/G, Anti-TB, Narcotics, Cold 2-8°C, Item Type, Batch Tracked, Batch No./Mfg/Exp & PTS/PTR/MRP with box-reading tips and 6 practice quiz scenarios.',
        area: 'Pharma',
        userFeedback: true,
        refTag: 'PHARMA-GUIDE',
      },
    ],
  },
  {
    version: 'v7.4.0',
    codename: 'POS Precision, ATMS Unity & Restaurant Resilience',
    date: 'Dec 2026',
    status: 'STABLE',
    summary:
      'Fixed high-priority real-user POS complaints (receipt total mismatch, stock badge mismatch, customer phone hijack), unified ATMS across Retail and Restaurant POS, added cross-PC product photo sync, launched the standalone Thermal Receipt Designer Studio, and hardened Restaurant LAN/Wi-Fi reconnection.',
    items: [
      {
        kind: 'GEAR',
        title: 'Standalone 3-Column Thermal Receipt Designer Studio',
        detail:
          'Built a dedicated WinForms-style 2-inch & 3-inch Thermal Receipt Designer (separate from A4 PDF) with Toolbox section toggles/reorder, 5 presets (Classic, Rounded Card, Minimal Mono, GST 3-inch, Compact 2-inch), real outer borders (Solid/Double/Rounded/Dashed), divider styles, Total Box styles, fonts, true B&W thermal logo conversion, and 1:1 live canvas parity with real POS prints.',
        area: 'Retail POS',
        userFeedback: true,
        refTag: 'THERMAL-STUDIO',
      },
      {
        kind: 'CHAINS',
        title: 'Removed hardcoded ₹945.00 POS receipt preview',
        detail:
          'Sales saved the real total (e.g. ₹36,233.00) in SQLite, but the receipt modal showed a stale hardcoded ₹945.00 fallback because layout refresh was skipped after checkout. Now the receipt always rebuilds immediately from the real saved invoice.',
        area: 'Retail POS',
        userFeedback: true,
        refTag: 'FIX-P0',
      },
      {
        kind: 'CHAINS',
        title: 'Fixed fake "Out of Stock" badge on Retail POS cards',
        detail:
          'Product cards read OpeningStock instead of live CurrentStock, showing "Out of Stock" even when purchase stock (e.g. 116–118 PCS) was available. Cards now read live CurrentStock with green In Stock, amber Low Stock, and red Out of Stock states.',
        area: 'Retail POS',
        userFeedback: true,
        refTag: 'POS-STOCK',
      },
      {
        kind: 'CHAINS',
        title: 'Fixed customer mobile lookup lock & broken Change button',
        detail:
          'Typing partial digits (like 78629) no longer hijacks and locks onto an existing customer. Partial input now shows clickable suggestions with a 150ms debounce; exact 10-digit numbers auto-link cleanly; and the previously missing ResetToWalkInCustomerCommand behind the "Change" button is now wired.',
        area: 'Retail POS',
        userFeedback: true,
        refTag: 'FIX-P0',
      },
      {
        kind: 'GEAR',
        title: 'Cross-PC Retail Product Photo Sync over LAN',
        detail:
          'Photos picked on the main PC now import into a content-addressed SHA-256 ProductImages store, serve over Kestrel (/sns/retail/assets/product/{fileName}) with strict path-traversal protection and a 5 MB cap, and auto-download & cache on counter PCs for offline rendering.',
        area: 'Retail POS',
        userFeedback: true,
        refTag: 'FIX-P2',
      },
      {
        kind: 'ENGINE',
        title: 'Universal ATMS Operator Controls & Audit in Retail POS',
        detail:
          'Added native ATMS Portal and Operator Login/Switch buttons directly in the Retail POS header, enforced per-staff MaxDiscountPercent limits (both Percent and Amount modes), stamped operator names onto invoices, and recorded ATMS audit entries on sale creation.',
        area: 'ATMS / Security',
        userFeedback: true,
        refTag: 'FIX-P3',
      },
      {
        kind: 'CHAINS',
        title: 'Restaurant POS unified onto single ATMS Lock',
        detail:
          'Eliminated the confusing double-lock overlap where ATMS was active in the top bar while the legacy cashier bar showed "Unauthenticated". When ATMS is enabled, it is now the single source of truth; legacy PIN login remains intact as fallback when ATMS is off.',
        area: 'Restaurant',
        userFeedback: true,
        refTag: 'FIX-P1',
      },
      {
        kind: 'ENGINE',
        title: 'Restaurant SNS Hardening (RST0–RST3)',
        detail:
          'Fixed the self-cancelling reconnect loop with fast 1s→2s→4s→5s backoff and Windows Sleep/Wake + NetworkChange auto-heal. Added bounded TTL + 10,000-entry cap for _seenMessageIds, 15s WebSocket KeepAlive, serialized per-socket broadcasts, /24 DHCP-safe /resync, and ±5 min clock skew tolerance (6 min replay TTL).',
        area: 'Restaurant',
        refTag: 'RST0–RST3',
      },
    ],
  },
  {
    version: 'v7.3.0',
    codename: 'Retail SNS Multi-Counter Engine',
    date: 'Dec 2026',
    status: 'STABLE',
    summary:
      'Complete rebuild of Retail multi-PC networking (C1 Host + C2–C5 Counters) using built-in Microsoft ASP.NET Core Kestrel, WebSockets, DPAPI vaults, and per-company SQLite outbox queues.',
    items: [
      {
        kind: 'ENGINE',
        title: 'Retail SNS Host Engine & 6-Digit OTP Pairing (R1)',
        detail:
          'Added authoritative Retail SNS endpoints (/sns/retail/*) with permanent HostId GUID identity, single-use 6-digit CSPRNG OTP pairing, unique counter prefixes (C2- to C5-), 256-bit DeviceToken auth stored SHA-256 hashed on Host and DPAPI-encrypted on clients, plus auto-start on Retail workspaces.',
        area: 'Networking',
        refTag: 'R1',
      },
      {
        kind: 'ENGINE',
        title: 'Real-Time Kestrel WebSocket Hub & DHCP Auto-Recovery (R2)',
        detail:
          'Built /sns/retail/ws with 15s KeepAlive, 2,000-event delta ring buffer for /delta?sinceSeq=X catch-up, strict HostId GUID locator across UDP 18591 + /24 sweep, and Windows Sleep/Wake auto-heal.',
        area: 'Networking',
        refTag: 'R2',
      },
      {
        kind: 'ENGINE',
        title: 'Per-Company SQLite Outbox & 30-Day Idempotency Ledger (R3)',
        detail:
          'All terminal writes (Sale, Product, Party) queue inside each company’s isolated SQLite database with permanent RequestId/SyncUuid keys, FIFO flush, exponential backoff (2s→4s→8s→30s→2m), write-gate serialization, and Dead-Letter retry.',
        area: 'Networking',
        refTag: 'R3',
      },
      {
        kind: 'GEAR',
        title: 'Real Retail SNS Network Console & 1-Click Admin Setup (R1/R4)',
        detail:
          'Replaced simulated diagnostics with live C1–C5 fleet grid, online/offline presence, Revoke button, real outbox counts, Clock Drift & AP/Client Isolation hints, 1-Click Admin setup (Private profile, Firewall rules, Adapter power-saving OFF), and Support Log export.',
        area: 'Retail POS',
        refTag: 'R4',
      },
      {
        kind: 'GEAR',
        title: 'Setup Wizard Direct Retail SNS Pairing (R5)',
        detail:
          'Joining a Retail host from the first-time Setup Wizard now pairs directly with /sns/retail/pair, stores the DPAPI vault credentials, pulls initial products right away, and keeps fallback support for older hosts.',
        area: 'Retail POS',
        refTag: 'R5',
      },
      {
        kind: 'CHAINS',
        title: 'R0 Safety Fixes: Zero Lost Bills & StringContent Bug',
        detail:
          'Fixed 4× StringContent reuse bug in retry loops, eliminated shared INV-B invoice collisions via per-counter prefixes, isolated pending queues per company with .corrupt quarantine, fixed broken RadioButton selection, and cleaned stale port 8080/8085 references to 18590.',
        area: 'Retail POS',
        userFeedback: true,
        refTag: 'R0',
      },
    ],
  },
  {
    version: 'v7.2.0',
    codename: 'Pharma ERP, ATMS Core & Security Hardening',
    date: 'Dec 2026',
    status: 'STABLE',
    summary:
      'Production baseline introducing full Pharma & Medical Store batch/FEFO compliance, immutable ATMS audit logging, EMS auto-attendance bridge, and strict LAN security hardening.',
    items: [
      {
        kind: 'ENGINE',
        title: 'Pharma & Medical Store ERP (Batch, FEFO & Godowns)',
        detail:
          'Built batch-level stock core with Purchase inward, atomic Sale deduction, FEFO batch picker, multi-godown Cold Storage transfers, expiry write-off, Return buckets (Saleable / Expired / Damaged), Excel batch import, and Option A 3-PC Host-Client LAN routing.',
        area: 'Pharma',
        refTag: 'P1–P4',
      },
      {
        kind: 'ENGINE',
        title: 'ATMS Gear: Immutable Audit Log, RBAC & Auto-Lock',
        detail:
          'Added staff login, Admin Portal, Day Report, Quick Switch (Ctrl+Shift+U), configurable idle auto-lock, immutable SQLite audit triggers, lockout protection, and A-to-Z document attribution.',
        area: 'ATMS / Security',
        refTag: 'ATMS',
      },
      {
        kind: 'GEAR',
        title: 'ATMS ↔ EMS Auto-Sync & Smart Attendance Bridge',
        detail:
          'Automatically syncs ATMS staff users to the EMS employee directory and records smart login auto-attendance.',
        area: 'ATMS / Security',
      },
      {
        kind: 'GEAR',
        title: 'Pharma Batch Tracker, Reports & 3-PC Terminal UI',
        detail:
          'Added dedicated Batch Tracker button, Batch Sales & Staff Trace reports, DL 20B/21B settings, and Return Batch/Bucket UI screens.',
        area: 'Pharma',
      },
      {
        kind: 'CHAINS',
        title: 'Pharma Safety Hardening (F1–F5)',
        detail:
          'Hard-blocked expired batches with zero override bypass, added AsyncLocal ATMS request scope, OTP device pairing, expiring revocable session tokens, 30-day RequestId idempotency, Host-routed edits, unified firewall rule name, and 503 company-switching notice.',
        area: 'Pharma',
        refTag: 'F1–F5',
      },
      {
        kind: 'CHAINS',
        title: 'BrowserBridge CORS, PFX Env Secret & UI Dialog Fixes',
        detail:
          'Tightened BrowserBridge CORS and removed token leaks, moved Authenticode PFX password to SBV1_PFX_PASSWORD env variable, separated Pharma vs Food fields, fixed Opening Batch header clipping, and eliminated the Firm-to-ATMS unlock loop trap.',
        area: 'Build / Core',
        userFeedback: true,
      },
    ],
  },
];
