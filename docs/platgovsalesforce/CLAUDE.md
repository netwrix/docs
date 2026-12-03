# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Product

**Strongpoint** (formerly Platform Governance for Salesforce) is a Salesforce managed package that auto-documents customizations and enforces change management and compliance workflows. It is a single-version SaaS product (`version: "current"`), so all edits apply to the one live version.

The product was rebranded from "Platform Governance for Salesforce" back to "Strongpoint" (now "Strongpoint for Salesforce"). Internal Salesforce UI labels (e.g., "Strongpoint DLU Parameter", "Strongpoint Home Page") already used the "Strongpoint" name. When writing or editing docs, use "Strongpoint" going forward. Older content still referencing "Platform Governance for Salesforce" hasn't been fully migrated yet — update it to "Strongpoint" when you touch a page for another reason, but a repo-wide rename is a separate, deliberate effort.

The app is accessed in Salesforce via **App Launcher > Netwrix Lightning**.

## Content Map

The docs follow the standard documentation zones (see `.claude/references/documentation-section-guide.md`):

| Directory | Zone | What it covers |
|---|---|---|
| `release-notes/` | Release Notes | What's New stub page linking to the release notes on Community |
| `getting-started/` | Getting Started | Product orientation: what Strongpoint documents, navigating the UI, FAQ |
| `requirements/` | Requirements | Minimum user permissions, sandbox and dev orgs, features by license type |
| `install/` | Install and Update | Package install, Getting Started Wizard, initial scan setup, data validation, license upgrade/downgrade |
| `configuration/` | Configuration | Settings overview, credentials, Named Credentials, access and permissions, Configuration and Stats, Platform Governor |
| `scanner/` | Administration (band sibling) | Scanner overview, running, scheduling, FastScan, field-level scanner, DLU scanner |
| `tools/` | Administration (band sibling) | Access review, DRD, environment comparison, field tracking, package usage, profile/permission comparison, system permission tracking, user activity, export tools |
| `customizations/` | Administration (band sibling) | Customization records (Lightning and legacy), folder customizations |
| `changemanagement/` | Administration (band sibling) | Change Requests, change/approval policies, change logs, data tracking, documented metadata types, resolving non-compliant changes |
| `cleanup/` | Administration (band sibling) | Cleanup overview, unused customization tools, Date Last Used (DLU) |
| `releasemanagement/` | Administration (band sibling) | Deployments, deployment logs, access reports, multiple environments, rollback |
| `techdebt/` | Administration (band sibling) | Tech debt workflows: auto-documentation, change monitoring, org clean-up, org-specific approaches |
| `integrations/` | Integrations & API | Jira (classic and Forge), Zendesk integrations |
| `troubleshooting/` | Troubleshooting | Scanner troubleshooting guide, data tracking troubleshooting |

### Redirects

Pages moved during the zone reorganization are redirected in `src/config/redirects/platgovsalesforce-restructure.js`. If you move or rename a page, add its old path there.

## Key Terminology

- **Scanner** — the process that catalogs all Salesforce metadata customizations; replaces the term "Spider" used in Strongpoint for NetSuite. Takes 4–5 days on first run.
- **Customization Record** — a Platform Governance record documenting a single Salesforce metadata object (field, class, flow, etc.).
- **Change Request** — the central record for planning, approving, and tracking a change.
- **Change Log** — audit trail of changes to customizations; generated automatically by the scanner.
- **DRD (Dependency Relationship Diagram)** — graphical view of a customization and its relationships with other objects.
- **DLU (Date Last Used)** — tracks when a customization was last actively used; used to identify candidates for cleanup.
- **Platform Governor** — monitors Salesforce Governor Limit usage.
- **FastScan** — a targeted quick scan for specific metadata types.
- **Change/Approval Policy** — rules that define what level of approval a change to a given customization requires.
- **Data Tracking** — optional feature that logs or blocks changes to data records (not just metadata).

## License Tiers

Content frequently references which license tier a feature requires. The three tiers are:

1. **Automated Documentation** — Scanner, Customization Records, DRD, Cleanup, Profile/Permission Comparison
2. **Intelligent Change Enablement** — adds Change Requests, deployments, environment comparison, user activity
3. **Enterprise Compliance** — adds Financial Controls, audit reports

When editing features gated behind a tier, check `requirements/features_by_license_type.md` for the current mapping.

## Authentication Methods

There are two authentication methods. Understanding both matters for the install and credentials docs:

- **Named Credentials (OAuth)** — recommended for all orgs; required when Salesforce user profiles have High Assurance enabled. Configured via External Client App. Does not break on session expiry.
- **Session ID (legacy)** — uses a dedicated Integration User's username, password, and security token. Does not work with High Assurance. Documented inside a `<details>` block in `install/installing_strongpoint.md`.

## Ticketing Integrations

There are two separate Jira integrations:

- **Jira Integration** (`integrations/jiraintegration/`) — older REST-based integration
- **Jira Forge Integration** (`integrations/jiraintegrationForge/`) — newer Forge app-based integration

These are distinct products with different setup steps. Don't conflate them.

## Images

Images are stored at `/static/images/platgovsalesforce/` organized by section (e.g., `/images/platgovsalesforce/installing_strongpoint/`, `/images/platgovsalesforce/customizations/`). Moving a page does not affect its images. Reference with absolute paths. Image format is `.webp`.
