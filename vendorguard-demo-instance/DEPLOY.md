# VendorGuard RIA — Demo Instance Deployment

## What this is
A standalone demo version of VendorGuard RIA with:
- No login required — opens straight to a pre-populated dashboard
- 8 real-world vendors with realistic data (SS&C, Broadridge, Schwab, Deloitte, Smarsh, Advent, Riskalyze, Orion)
- Pre-completed questionnaires for 3 vendors
- Pre-loaded document library with AI analyses
- All AI features fully functional (questionnaire scoring, document review, report generation)
- Demo banner at top — saves are disabled, everything else works

## Deployment steps

### Step 1 — Create a new Vercel project
1. Go to vercel.com → New Project
2. Import from GitHub OR upload this folder directly
3. Project name: `vendorguard-demo` (or similar)

### Step 2 — Set environment variables
In Vercel project settings → Environment Variables, add:
- `ANTHROPIC_API_KEY` = your Anthropic API key (same one used in production)

### Step 3 — Deploy
Click Deploy. The demo will be live at your Vercel URL immediately.

## Pre-loaded demo data
### Vendors
| Vendor | Category | Risk Tier | Score |
|--------|----------|-----------|-------|
| SS&C Technologies | Administrator | Low | 82 |
| Broadridge Financial Solutions | IT Service Provider | High | 68 |
| Charles Schwab Advisor Services | Custodian | Medium | 74 |
| Deloitte & Touche LLP | Auditor | Unscored | — |
| Smarsh Inc. | Electronic Comms Review | Critical | 44 |
| Advent Software (SS&C Advent) | OMS / PMS | Medium | 71 |
| Riskalyze (Nitrogen) | IT System | Low | 79 |
| Orion Portfolio Solutions | Compliance Management System | High | 63 |

### Pre-completed questionnaires
- SS&C Technologies (18/18 — Low risk)
- Broadridge Financial Solutions (18/18 — High risk)
- Smarsh Inc. (18/18 — Critical risk)

### Pre-loaded documents
- SS&C: SOC 2 Type II report + Cyber insurance certificate
- Broadridge: SOC 2 Type II report
- Smarsh: Information security policy

### Pre-loaded team
- Justin Long (Admin)
- Sarah Johnson (Reviewer)
- Mike Chen (Reviewer)
- Amy Davis (Read-only)

## Notes
- The Supabase connection is stubbed — no database reads/writes occur
- All AI calls go through /api/claude.js and require ANTHROPIC_API_KEY
- Saves show a "Demo mode — disabled" toast instead of saving
- Sign out reloads the page back to the demo dashboard
