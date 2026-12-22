# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Product

**Strongpoint for NetSuite** (formerly Strongpoint) is a NetSuite SuiteApp that auto-documents customizations and enforces change management and compliance workflows. It is a single-version SaaS product (`version: "current"`), so all edits apply to the one live version.

The legacy product name "Strongpoint" still appears in some file names, internal NetSuite UI labels, and older content. When writing or editing docs, use "Strongpoint for NetSuite" — not "Strongpoint" — except when referring to a specific UI element that says "Strongpoint" (e.g., the Strongpoint tab in NetSuite's toolbar).

## Content Map

| Directory | Zone | What it covers |
|---|---|---|
| `release-notes/` | Release Notes | Stub page linking to the release notes on Community |
| `getting-started/` | Getting Started | What is documented, what the Spider is, navigation, FAQ, Go Live FAQ |
| `requirements/` | Requirements | Prerequisites and features by license type |
| `install/` | Install and Update | Bundle install, license manager, running the Spider, redeploying scripts in a sandbox |
| `configuration/` | Configuration | AutoSpider alerts, users, menus, Strongpoint tab access, role permissions, installation settings report |
| `admin/` | Administration (core) | User management reports |
| `customizations/` | Administration band | Customization records, impact analysis, ERD, change logs |
| `cleanup/` | Administration band | Archiving, restoring, and deleting unused fields and customizations; `automated-search-cleanup/` for unused saved searches |
| `script-management/` | Administration band | Critical Script Analysis: performance, errors, debugging logs, scheduler |
| `bundle-removal/` | Administration band | Uninstalling the bundle |
| `change-management/` | Administration band | Change Requests, Process Issues, Deployment Records, Opportunistic Clearance, environment comparison, approval policies, reports |
| `financial-controls/` | Administration band | Agent: automated IT/financial controls, control incidents, lookback, pre-approved changes |
| `segregation-of-duties/` | Administration band | Advanced SoD: rules, violations, approvals, reports, clean-up |
| `tools/` | Administration band | Standard Field Impact Analysis, Tools menu overview |
| `uar/` | Administration band | UAR administration: setup, install, admin views |
| `user-guide/` | User Guide | End-user UAR guides: `uar-owner/`, `uar-reviewer/`, `uar-auditor/` |
| `integrations/` | Integrations & API | Jira (classic + Forge), ServiceNow, Zendesk, Integration Mapping, REST API overview (Change Request API, Customizations API) |
| `troubleshooting/` | Troubleshooting | Troubleshooting guides for known issues, Contact Support |

Zone positions: Release Notes 10, Getting Started 20, Requirements 30, Install and Update 40, Configuration 50, Administration band 60-150, User Guide 160, Integrations & API 170, Troubleshooting 180. The root `index.md` is the landing page at position 1.

## Key Terminology

- **Spider** — the scanning process that catalogs all NetSuite customizations; runs on a schedule or manually. Takes 4–5 days on first run.
- **Customization Record** — a Platform Governance record that documents a single NetSuite customization object (script, field, workflow, etc.)
- **Change Request** — the central record for planning, approving, and tracking a change. Links to Process Issues, Deployment Records, and customizations.
- **Process Issue** — optional pre-change record for triaging and initiating a Change Request; can link to external ticketing systems.
- **Deployment Record** — tracks deployment approvals after a Change Request is approved.
- **Agent** — the automated control engine; monitors financially relevant records and fields outside of configuration changes.
- **SoD (Segregation of Duties)** — role/permission conflict detection and enforcement.
- **UAR (User Access Review)** — periodic review process confirming users have appropriate roles and permissions.
- **Opportunistic Clearance** — a setting that auto-clears low-risk non-compliant changes without full approval.
- **Change Level** — the compliance tier required for a change, determined automatically by change/approval policies.

## Module Tiers

Content frequently references which license tier a feature requires. The three tiers are:

1. **Documentation** — Spider + Customization Records
2. **Intelligent Change Management** — adds Change Requests, Process Issues, environment comparison
3. **Enterprise Compliance** — adds Advanced SoD, UAR, Agent, blocking controls

When editing features gated behind a tier, check `requirements/features_by_license_type.md` for the current mapping before making claims about availability.

## UAR Role Structure

UAR has four distinct reviewer roles, each with its own subdirectory under `uar/`:

- **Admin** (`uar/admin/`) — creates and manages reviews
- **Owner** (`user-guide/uar-owner/`) — reviews roles they own
- **Auditor** (`user-guide/uar-auditor/`) — read-only audit access
- **Additional Reviewer** (`user-guide/uar-reviewer/`) — assigned by Owners for membership reviews

When editing UAR content, verify which role perspective the file is written from — they have overlapping but distinct workflows.

## Ticketing Integrations

There are two separate Jira integrations:

- **Jira Integration** (`jiraintegration/`) — older REST-based integration
- **Jira Forge Integration** (`jiraforgeintegration/`) — newer Forge app-based integration

These are distinct products with different setup steps. Don't conflate them.

## Images

Images are stored at `/static/images/platgovnetsuite/` organized by section (e.g., `/images/platgovnetsuite/sod/`, `/images/platgovnetsuite/uar/`). Reference with absolute paths. Image format is `.webp`.
