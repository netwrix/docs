---
title: "Getting Started"
description: "Install Password Policy Enforcer on servers and clients, and exclude PPE files from antivirus checks so the password policy is enforced."
sidebar_position: 2
---

# Getting Started

Review the [Domain and Local Policies](/docs/passwordpolicyenforcer/11.0/installation/domain_and_local_policies.md) topic.

## Install Products

Password Policy Enforcer (PPE Server) is installed on every domain controller to enforce the
password policy for domain user accounts, or on individual servers and workstations to enforce the
password policy for local user accounts. See the
[Install Password Policy Enforcer on a Server](/docs/passwordpolicyenforcer/11.0/installation/installationserver.md) or
[Install with Group Policy Management](/docs/passwordpolicyenforcer/11.0/installation/installationgpm.md) topics for additional
information.

The Configuration Console can be installed on what ever servers are convenient for you to access. It
is a selectable feature in the server installation **msi** package. See the
[Install Password Policy Enforcer on a Server](/docs/passwordpolicyenforcer/11.0/installation/installationserver.md) topic for additional
information.

The Mailer Service is installed on a single server in each domain. See the
[Install Password Policy Enforcer on a Server](/docs/passwordpolicyenforcer/11.0/installation/installationserver.md) topic for additional
information.

Password Policy Enforcer client is optional, but recommended. Users receive immediate feedback when
setting up their passwords. This saves your users time and frustration when picking compliant
passwords. See the [Install Password Policy Enforcer Client](/docs/passwordpolicyenforcer/11.0/installation/installationclient.md) or
[Install with Group Policy Management](/docs/passwordpolicyenforcer/11.0/installation/installationgpm.md) topics for additional
information.

Password Policy Enforcer Web is a separate product enabling users to change their Windows domain
password from a web browser. See the [Password Policy Enforcer Web](/docs/passwordpolicyenforcer/11.0/web-overview/web_overview.md) topic for
additional information.

Create the **Compromised Passwords Base** before enabling the Compromised Password Check. See the
[HIBP Updater](/docs/passwordpolicyenforcer/11.0/installation/hibpupdater.md) topic for additional information.

## Exclude PPE Files from AntiVirus Checks

**Domain Controller**

**PPE.DLL** if this file doesn't load, the password policy isn't enforced.

**Clients**

**PPEClt.dll** and **APRClt.dll** if either of these files are blocked, the client doesn't run.

## Next Steps

You can work through the [Evaluate Password Policy Enforcer](/docs/passwordpolicyenforcer/11.0/evaluation/evaluation_overview.md).
