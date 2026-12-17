---
title: "Generate URLs"
description: "Generate the consumer URL and audience URL for a Directory Manager client, such as Admin Center or a portal, to create the relying party trust in AD FS."
sidebar_position: 10
---

# Generate URLs

Generate the consumer URL and audience URL for the Directory Manager client with which you want to
configure AD FS. These URLs are required while creating the relying party trust in AD FS.

The consumer URL and audience URL are unique for each Directory Manager client. Clients include:

- Admin Center
- Directory Manager portals (each portal is treated as a separate client)
- Management Shell
- Directory Manager APIs

With multiple instances of Directory Manager, multiple Admin Centers and Management Shells are
available as separate clients.

## Generate the Consumer URL for a Directory Manager Client

Step 1 – In Authenticate, click the **Generate URL's** tab. The Generate URL's page is displayed.  
See the [Launch Authenticate](/docs/directorymanager/11.1/authenticate/overview.md#launch-authenticate) section of the
[Authenticate](/docs/directorymanager/11.1/authenticate/overview.md) topic for additional information.

Step 2 – In the Select Client to Generate Consumer URL dropdown list, select a Directory Manager
client to set up AD FS with it. Let’s suppose you select the Directory Manager portal named
_Wizard_.

Step 3 – The URL displayed in the Consumer URL box is a unique identifier for the selected client.
It is used to set up relying party trust in AD FS. Click **Copy** to copy it. Then paste it in a
file, preferably a text file, to save it.

:::note
On upgrade to Directory Manager 11, you must generate the consumer URL again for the Directory
Manager client configured with AD FS, and update it in AD FS.
:::


## Generate Entity ID/Audience URL

Step 1 – In Authenticate, click the **SAML Providers** tab. The SAML Providers page is displayed.  
See the [Launch Authenticate](/docs/directorymanager/11.1/authenticate/overview.md#launch-authenticate) section of the
[Authenticate](/docs/directorymanager/11.1/authenticate/overview.md) topic for additional information.

Step 2 – Click **New Provider**.

Step 3 – On the Create New Provider page, the Identity storesdropdown list displays the identity
stores defined in Directory Manager. Select an identity store.

The Client dropdown list displays the Directory Manager clients with respect to the identity store.
Select the client with which you want to set up the SAML provider.  
The client you select must be the one for which you generated the consumer URL.  
To continue with the example, select the Directory Manager portal named _Wizard_ in the Client
dropdown list.

Step 4 – The Entity ID/Audience box displays a URL. Click **Copy** to copy it. Then paste it in a
file, preferably a text file, to save it.
