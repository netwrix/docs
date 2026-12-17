---
title: "Microsoft Entra Global Secure Access"
description: "Connect Global Secure Access so AI Security can list the AI apps people reach through Microsoft Entra Internet Access, and who reached them."
sidebar_position: 17.5
---

# Microsoft Entra Global Secure Access

Connect Global Secure Access so AI Security can list the AI apps people reach through Microsoft Entra Internet Access, who reached each one, and from which devices. It reads Microsoft's own reports of that traffic, never the traffic itself, and never what anyone typed or received.

Each AI app is a row on the **Shadow AI** page. An app the AI Security catalog knows is named as the catalog names it. An app the catalog doesn't know keeps the name Microsoft gives it and is marked for a look.

## Before you start

* Have Microsoft Entra Internet Access, on its own or as part of Microsoft Entra Suite, with devices sending their traffic through the Global Secure Access client.
* Connect Microsoft Entra ID first. This source reads with its app registration. See [Microsoft Entra ID](/docs/1secureaisecurity/configuration/sources/microsoft-entra-id.md).
* Have a Global Administrator or Privileged Role Administrator make the grant. The card says "Needs Global Administrator or Privileged Role Administrator."

## Connect Global Secure Access

1. In AI Security, select **Sources**.
2. In the **Microsoft Entra Global Secure Access** row, click **Connect**. The **Global Secure Access reports** card opens. It says "Gives 1Secure NetworkAccess-Reports.Read.All, which covers all web traffic. 1Secure keeps only AI apps. Read-only."
3. Click **Grant with my sign in**. A small Microsoft window opens. Sign in and accept the permission.
4. The card reads **Granted**, and 1Secure tests the source. When the test passes, the row reads **Connected**.

### With your own app registration

If you connected Microsoft Entra ID with an app registration of your own, grant the permission on that registration instead.

1. In the Microsoft Entra admin center, open **App registrations**, then your registration.
2. Under **API permissions**, add the Microsoft Graph application permission `NetworkAccess-Reports.Read.All`, and grant admin consent.
3. In AI Security, select **Sources**, connect **Microsoft Entra Global Secure Access**, and test it.

## What this connector reads

| What | From |
|------|------|
| The AI apps reached, with Microsoft's counts of transactions and bytes and its risk score | The cloud application report, filtered to generative AI and AI model providers |
| The people who reached each app, by sign-in name | The user report of each app |
| The devices each app was reached from | The device report of each app |

It reads the last seven days by default, the same period as the endpoint sources.

## Permissions

| Permission | Type | Why |
|------------|------|-----|
| `NetworkAccess-Reports.Read.All` | Microsoft Graph application | Reads the reports this page lists. Read-only. |

## Test and scan results

Where the test finds no Internet Access in the tenant, it says "Turn on Microsoft Entra Internet Access to see AI apps here." The permission is in place, and no grant changes this. Turn on Internet Access in Global Secure Access for your devices.

Where a scan couldn't read something, the scan drawer lists it under "Not scanned:" with what to do under "To fix:".

| Not scanned | To fix |
|-------------|--------|
| "The AI apps people reach through Global Secure Access, because the app registration cannot read its reports." | "Grant the 1Secure registration the Microsoft Graph application permission NetworkAccess-Reports.Read.All." |
| "The AI apps people reach through Global Secure Access, because Internet Access is not set up in this tenant." | "To see them, turn on Internet Access in Global Secure Access for your devices." |
| "The AI apps people reach through Global Secure Access, because it reported no traffic for this period." | "Check that Internet Access is on and that devices run the Global Secure Access client." |
| "The AI apps people reach through Global Secure Access, because Microsoft slowed the scan down." | "Wait for the next scan, which reads it again." |
| "The AI apps people reach through Global Secure Access, because the read did not complete." | "Wait for the next scan, which reads it again." |
| "The people and devices of some AI apps from Global Secure Access, which were not read this scan." | "Wait for the next scan, which reads them again." |

For the test messages every platform shares, see [Sources](/docs/1secureaisecurity/configuration/sources/index.md#test-and-scan-results).
