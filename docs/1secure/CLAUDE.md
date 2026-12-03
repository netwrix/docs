# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Product

**Netwrix 1Secure** is a multi-tenant SaaS application (Azure-hosted) that helps Managed Service Providers (MSPs) audit on-premises and cloud environments across multiple client organizations. The primary audience is MSP IT staff and security analysts managing multiple client tenants.

Always write "Netwrix 1Secure" on first mention; "1Secure" is acceptable thereafter.

## Key Concepts

| Term | Meaning |
|---|---|
| MSP | Managed Service Provider — the main user persona; manages multiple client orgs |
| Organization | A client tenant managed by the MSP within 1Secure |
| Site | A logical grouping of data sources within an organization |
| Source | A monitored environment (AD, Computer, Exchange Online, Entra ID, SharePoint Online, SQL Server) |
| Connector | The configuration that connects 1Secure to a specific source instance |
| Netwrix Cloud Agent | The on-premises agent that collects data and sends it to the 1Secure cloud |
| Risk Profile | A named set of risk metrics with thresholds; assigned to an organization |
| Risk Metric | A measurable security parameter (e.g., inactive accounts, stale permissions) |
| State-in-Time | A point-in-time snapshot report used for risk assessment |

## Directory Structure

1Secure is a **single-version** SaaS product — no version subdirectories.

```
docs/1secure/
├── index.md                    # Product landing page (kept at the root so /docs/1secure/ resolves)
├── freetrial.md                # Position 5: recorded exception, see below
├── gettingstarted/             # Position 10: overview, how it works, security
│   └── security/               # How Netwrix protects tenant data
├── requirements/               # Position 20: system requirements and data source prerequisites
├── install/                    # Position 30: agent installation and update
├── configuration/              # Position 40: one-time setup
│   ├── sourcesandconnectors/   # UI steps to add sources and connectors (automatic path)
│   ├── datacollection/         # Permissions and audit settings per source type
│   │   ├── activedirectoryauditing/
│   │   ├── computer/
│   │   └── logonactivity/
│   ├── admanual/               # Manual AD audit configuration
│   ├── gpmanual/               # Group Policy config
│   ├── computer/               # Computer source config
│   ├── logonactivity/          # Logon Activity config
│   ├── sqlserver/              # SQL Server config
│   ├── windowsserver/          # Windows Server config
│   └── registerconfig/         # Classifier setup (registerconfig)
├── admin/                      # Position 50: day-to-day operation
│   ├── dashboard/              # Dashboard and alerts timeline
│   ├── organizations/          # Org management, users, roles
│   │   └── addingusers/
│   ├── searchandreports/       # Reports, filters, subscriptions, compliance
│   ├── riskprofiles/           # Risk profiles, metrics, dashboard
│   ├── alerts/
│   └── login/
├── integration/                # Position 60: ConnectWise, ServiceNow, SharePoint
└── kb/                         # Knowledge base / troubleshooting articles
```

The zones follow `.claude/references/documentation-section-guide.md`. Release Notes, Migration, User Guide, and a standalone Troubleshooting zone don't apply to 1Secure today. Don't add a second configuration zone or move setup content back under `admin/`.

**Recorded exception:** `freetrial.md` is a standalone commercial page, which the Getting Started zone excludes. It stays at the root, just ahead of Getting Started, because the self-serve trial is the front door for this SaaS product. That is a smaller deviation than putting it inside the zone.

## Frontmatter Pattern

Every file uses this frontmatter:

```yaml
---
title: "Title here"
description: "Title here"
sidebar_position: <integer>
---
```

`title` is the page name. Write `description` as one sentence of 70 to 160 characters that says what the reader can do or learn on the page, never a copy of the title (the pre-commit check blocks a new page whose description repeats it; see `.claude/references/seo-guide.md`). The `description: "Title here"` line above is a placeholder to replace. Index/overview pages that use `DocCardList` to auto-list children don't need body content beyond a brief intro.

## Content Patterns

- **Index pages** (`overview.md`, `index.md`): Brief intro + `<DocCardList />` to render child links. Import: `` `import DocCardList from '@theme/DocCardList';` `` inside a `` `mdx-code-block` `` fence.
- **Configuration sections** often have two paths: automatic (recommended, done through the UI when adding a source) and manual (step-by-step for environments requiring it). Always present both and lead with the automatic method.
- **`configuration/datacollection/`** covers permissions and audit settings the agent needs on the monitored systems. The sibling manual folders (`admanual/`, `computer/`, and so on) cover OS and policy steps the admin performs on the target environment.
- **`configuration/sourcesandconnectors/`** covers UI steps to add sources and connectors in the 1Secure console. Lead with this automatic path, then the manual folders.
- Risk metric content lives in `admin/riskprofiles/metrics_list.md`; do not duplicate metric descriptions elsewhere.
