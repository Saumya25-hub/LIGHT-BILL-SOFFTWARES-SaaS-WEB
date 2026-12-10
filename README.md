# S TOM’S — SIGNATURES LIGHT BILL ERP (SBV1)

[![Release](https://img.shields.io/badge/Release-v2.2.7-blue.svg)](https://github.com/Saumya25-hub/LIGHT-BILL-SOFFTWARES-SaaS-WEB/releases/tag/v2.2.7)
[![Platform](https://img.shields.io/badge/Platform-Windows%2010%20%7C%2011%20(64--bit)-success.svg)]()
[![License](https://img.shields.io/badge/License-Commercial%20ERP-orange.svg)]()
[![Free Trial](https://img.shields.io/badge/Trial-35%20Days%20Free-brightgreen.svg)]()

> **S TOM'S — SIGNATURES LIGHT BILL ERP (SBV1)** is an ultra-fast, offline-first commercial desktop billing and business management software engineered for textile weaving mills, manufacturers, wholesale traders, and retail marts.
> Official Website & SaaS Portal: [https://sbv1-sofftwares-saa-s-web.vercel.app](https://sbv1-sofftwares-saa-s-web.vercel.app)

---

## ⚡ Direct Download & Installation

- **Windows Desktop Installer**: [Download SIGNATURES-BILL-Setup.exe (v2.2.7)](https://github.com/Saumya25-hub/LIGHT-BILL-SOFFTWARES-SaaS-WEB/releases/download/v2.2.7/SIGNATURES-BILL-Setup.exe)
- **Latest Stable Tag**: [v2.2.7-selective-company-sync](https://github.com/Saumya25-hub/LIGHT-BILL-SOFFTWARES-SaaS-WEB/releases/tag/v2.2.7)
- **Trial Period**: 35 Days Unrestricted Full Access (Zero Payment, No Credit Card Required)
- **Package SHA-256 Checksum**: `4FC18C3A47128EE77629DC1D813CFBCA9D15D9495DB208F2C76433838DB4B694`

---

## 🏭 Major Features in v2.2.7

### 1. Weaving Mill & Karkhana Factory Floor Engine
- **Live Loom Floor Monitoring**: Real-time status grid for Waterjet, Airjet, Rapier, and Sulzer looms with instant indicators (Running, Idle, Stop, Maintenance).
- **Warp Beam Register & Run-Out Math**: Auto-calculates Total Ends, Reed Count, and forecasts beam run-out meters in real time.
- **Taka Production Register & Roll Cutter**: 1-click taka cut with auto-incrementing Lot No & Taka No, actual meters, weight in Kg, and average grams/meter (g/m) density.
- **Floor-to-Sales 1-Click Taka Picker**: Seamlessly select In-Stock rolls inside Sales Invoices. Ticked rolls auto-populate billable meters and lot numbers without re-typing and transition to Sold status on bill save.
- **Multilingual Karkhana Floor Guide**: Step-by-step interactive onboarding guide in Hinglish, Gujarati, and English with an isolated Practice Demo Sandbox.

### 2. Selective Multi-Company Sync Pool
- **Opt-In Sync Pool Selection**: Check only the companies that should share catalog products and parties (e.g. 3 textile sister concerns), while keeping retail shops or personal enterprises 100% private, clean, and unflooded.
- **Strict Data Isolation Guarantee**: Stock quantities, invoices, financial ledgers, and bank balances remain 100% air-gapped per company SQLite database.
- **Zero-Flood New Company Creation**: Newly created companies start completely clean and isolated by default.

### 3. Statutory BOS E-Way Bill & Dispatch Engine
- Full statutory Rule 138 compliance: 1-click NIC JSON export, embedded portal automation with WebView2, cryptographic SHA-256 PDF vault verification, and multi-invoice batch dispatch.

### 4. High-Speed Counter Billing & Thermal Print
- Ultra-fast 0ms offline SQLite transactions with keyboard shortcuts (Ctrl+P party picker, Ctrl+N new creation, Ctrl+E inline edit).
- Native 80mm & 58mm ESC/POS thermal receipt printing with auto-cutter support.

---

## 💼 Business Suitability Matrix

| Business Type | Key Modules Used in SBV1 |
|---|---|
| **Textile Weaving Mills** | Loom Floor Monitor, Warp Beam Register, Taka Roll Cutter, Floor-to-Sales Picker |
| **Wholesale Traders** | Broker Management, Statutory BOS E-Way Bill, Excel Bulk Import, Challans |
| **Retail Marts & Kirana** | Barcode Scanner, 80mm Thermal Receipt, Keyboard Billing, Fast Party Picker |
| **Multi-Firm Owners** | Selective Multi-Company Master Sync Pool, Instant 0ms Company Switcher |
| **Restaurants & Cafes** | Dine-in Table Floor Tiles, Zero-Trust LAN KDS (Kitchen Display), Split Payments |

---

## 💻 System Specifications

* **Operating System**: Windows 10 / Windows 11 (64-bit architecture)
* **Runtime**: Bundled standalone .NET 8 (Zero client dependencies required)
* **Database**: Local embedded SQLite with WAL (Write-Ahead Logging) mode
* **Architecture**: Standalone win-x64, Authenticode Digitally Signed

---

## 🏢 About S TOM'S & Signatures Bill Technologies

**S TOM'S** delivers high-performance enterprise business solutions and desktop billing software tailored for pan-India textile markets, manufacturing hubs, and retail commerce.

* **GitHub Repository**: [Saumya25-hub/-Signatures-Bill-V1](https://github.com/Saumya25-hub/-Signatures-Bill-V1)
* **Website Repository**: [Saumya25-hub/LIGHT-BILL-SOFFTWARES-SaaS-WEB](https://github.com/Saumya25-hub/LIGHT-BILL-SOFFTWARES-SaaS-WEB)
* **WhatsApp Helpline**: +91 7862930700

---

## 🎨 Theming rules (Day & Night Mode Contrast)

- **Always use surface-aware tokens:** Components and pages must use CSS variables and semantic classes from `src/index.css` (`.tk-text`, `.tk-text-2`, `.tk-muted`, `.tk-surface`, `.tk-glass`, `.tk-pill`, `.tk-amber`, `.tk-green`, `.tk-badge-*`, `.tk-btn-*`) instead of hard-coded `text-white`, `text-black`, `text-slate-*`, `text-gray-*`, or `#hex` classes.
- **Scoped fixed dark surfaces:** Any element that intentionally keeps a dark surface in both Day and Night modes (such as hardware device frames, phone/KDS/PC bezels, terminal consoles, or image gradient scrims) MUST be wrapped with `data-surface="dark"` so all descendant text tokens resolve to high-contrast light colors.
- **Automated checks:**
  - `npm run check:colors` — verifies no hard-coded text or surface colors exist in UI components outside scoped `data-surface="dark"` containers, canvas effects, or SVG illustrations.
  - `npm run audit:contrast` — runs Playwright across every route in both `day` and `night` themes at desktop (`1440px`) and mobile (`375px`), failing on any WCAG AA violation (`< 4.5:1` normal text, `< 3.0:1` large text / UI borders).
