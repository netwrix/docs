---
title: "Sync Service Installation"
description: "Install the Change Tracker Sync Service on Windows Server 2022 and set up the Hub connection, ServiceNow authentication, URLs, and ITSM account."
sidebar_position: 10
---

# Sync Service Installation

The Sync Service runs as a Windows service. Change Tracker supports only a single instance
of the service. Run the installer executable, following the installer wizard steps in order.

## Requirements

- Windows Server 2022
- Change Tracker 8

Upgrading Existing Installations

Normally, the upgrade process involves running the new installer and clicking Next through the
wizard. Previously configured values become the new defaults (existing passwords aren't visible).

Version 2.2 is the exception. When upgrading to 2.2 or later, uninstall installations before 2.2
first, using the `unins000` application in
`C:\Program Files\NNT Change Tracker Suite\Gen7SyncService`.

Make a copy of the `Gen7SyncService.exe.config` file as this will contain all the settings for the
Sync Service.

Then remove the following folders:

- `C:\Program Files\NNT Change Tracker Suite\Gen7SyncService`
- `C:\Program Data\NNT\syncservice`

You can then proceed with a normal install.

Replace the contents of the `Gen7SyncService.dll.config` file with the contents of the config file
backed up earlier. If no backup is available then enter new configuration during the install wizard.

## Select Components

Under the “ITSM Integration” option, select one ITSM system to integrate with. For brevity this
document describes the steps for a ServiceNow setup, but the steps vary little between ITSMs.

![selectitsm](/images/changetracker/integration/itsm/selectitsm.webp)

## Change Tracker Hub Connection

Enter the required configuration values:

![itsmurl](/images/changetracker/integration/itsm/itsmurl.webp)

- In the “Hub Server URL” field, specify the URL for your Change Tracker REST API endpoint, e.g.
  https://changetracker-server/api
- In the “Sync service username” and “Sync service password” fields, enter the credentials for the
  Change Tracker user account which the service should use to connect to Change Tracker. Netwrix
  recommends creating a user account specifically for this purpose. Note: Change Tracker includes
  an “ITSM” role that already has the necessary permissions.

## Authentication

Select which type of authorization to use:

![authenticationtype](/images/changetracker/integration/itsm/authenticationtype.webp)

- Basic (provide Username / Password of a ServiceNow user account only). Use when OAuth
  authorization isn't available. The Sync Service sends the encoded credentials in the headers of
  every HTTP request.
- OAuth2 Resource Owner Password Flow (provide Username / Password of a ServiceNow user account, and
  Client ID / Client Secret of a ServiceNow OAuth application). Use with an OAuth application
  registration native to ServiceNow.
- OAuth2 Client Credentials Flow (provide Client ID / Client Secret of an OAuth application). Use if
  an OAuth application not registered with ServiceNow (e.g., Apigee) requires it.

## ITSM URLs

Enter the required configuration values:

![servicenowconnection](/images/changetracker/integration/itsm/servicenowconnection.webp)

- In the “ServiceNow ITSM Server URL” field, specify the URL for your ServiceNow REST API endpoint,
  e.g. https://service-now-server/api
- In the “ServiceNow OAuth2 Token URL” field (not applicable if using Basic Authentication), specify
  the URL for your OAuth2 token endpoint, e.g. https://service-now-server/oauth_token.do

## ITSM Account

Create a ServiceNow account specifically for the Sync Service to connect with. Configure the Sync
Service to use the same time zone as this ServiceNow account. Because UTC isn't
an option for a user's time zone in ServiceNow, the Sync Service defaults to GMT. The only
requirement here is for the time zones to match, so the easiest approach is to use GMT for the
ServiceNow user. However, you can configure the Sync Service to use a different time zone instead by
setting the serviceNow.timeZone element in the Sync Service configuration file (see the
administration page for instructions).

![servicenowcredentials](/images/changetracker/integration/itsm/servicenowcredentials.webp)

- In the “ServiceNow ITSM username” and “ServiceNow ITSM password” fields (not applicable if using
  OAuth2 Client Credentials), enter the credentials for the ServiceNow user account which the
  service should use to connect to ServiceNow.
- In the “ServiceNow OAuth2 Client ID” and “ServiceNow OAuth2 Client Secret” fields (not applicable
  if using Basic Authentication), enter the Client ID and Client Secret associated with the OAuth
  application registration.

## Silent installation

To install the Sync Service without answering the wizard, put a `defaults.json` file in the same
folder as the installer. The installer reads the file automatically and uses its values in place of
the wizard defaults. It applies to every ITSM connector.

The file has these sections:

- `hub` holds the Hub connection: `url`, `user`, and `password`.
- `proxy` holds the optional proxy settings: `url`, `domain`, `user`, and `password`.
- `services` is a list with one entry for each connector. Each entry needs a `name`, and
  `"enabled": true` selects the connector for installation.

The `name` of each connector is:

| Connector | `name` | Other keys |
| --- | --- | --- |
| BMC Remedy | `bmc` | `url`, `user`, `password` |
| Cherwell | `cher` | `url`, `user`, `password`, `clientid` |
| Jira | `jira` | `url`, `user`, `token`, `filter`, `approvedstatuses`, `itemfields`, `startfield`, `endfield`, `timezone` |
| ManageEngine ServiceDesk Plus | `mesd` | `authtype`, `url`, `apikey`, `clientid`, `clientsecret`, `authcode` |
| Samanage | `samg` | `url`, `user`, `password` |
| OpenText SMAX | `smax` | `url`, `tenant`, `user`, `password` |
| ServiceNow | `snow` | `authtype`, `url`, `tokenurl`, `user`, `password`, `clientid`, `clientsecret` |
| SunView ChangeGear | `sunv` | `url`, `user`, `password` |

The following example installs the ServiceNow connector with basic authentication:

```json
{
  "hub": {
    "url": "https://<hub-server>/api",
    "user": "<sync-service-user>",
    "password": "$CT_SYNC_PASSWORD"
  },
  "services": [
    {
      "name": "snow",
      "enabled": true,
      "authtype": "0",
      "url": "https://<instance>.service-now.com/api",
      "user": "<service-account>",
      "password": "$SNOW_PASSWORD"
    }
  ]
}
```

A value that starts with `$` names an environment variable that the installer reads instead, so you
don't need to store secrets in the file. To use a literal value that starts with `$`, write it as
`$$`. The installer never writes these values to its setup log.

A switch on the installer command line overrides the file. When you rerun the installer, the values
stored by the previous installation take precedence over the file.

:::note
Select only one ITSM connector. Change Tracker supports a single instance of the Sync Service.
:::
