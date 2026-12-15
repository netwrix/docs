---
title: "Configure the Pool and Site"
description: "Configure the IIS application pool and site for the Identity Manager production agent, including the SSL certificate and https binding on port 443."
sidebar_position: 30
---

# Configure the Pool and Site

This guide shows how to configure the application pool and website via IIS.

## Overview

IIS provides a platform for hosting and managing websites. See Microsoft's [introduction to IIS architecture](https://learn.microsoft.com/fr-fr/iis/get-started/introduction-to-iis/introduction-to-iis-architecture) for details.

To install the production agent, a website must be created and configured correctly, as part of an application pool.

This page describes the optimal configuration in IIS to prepare the production agent's installation.

## Configure the Application Pool and Site

Configure the application pool and site by proceeding as follows:

1. Open IIS and remove the default site and pool.

IIS can usually be found in Windows' search menu, or from Server Manager by accessing the **Tools** menu.

    ![IIS: Step 1](/images/identitymanager/prodagent_iis1.webp)

2. Right-click **Application Pools** to add a new pool named `Usercube`.

    ![IIS: Step 2](/images/identitymanager/prodagent_iis2.webp)

3. Right-click **Sites** to add a new site named `Usercube<Organization>`, ensure that the
selected application pool is `Usercube` and set the `path` field to the `Runtime` folder.

    ![IIS: Step 3](/images/identitymanager/prodagent_iis3.webp)

4. Right-click the application pool to open its advanced settings and ensure that the
following parameters are set as such:

    ![IIS: Step 4](/images/identitymanager/prodagent_iis4.webp)

    ![IIS: Step 5](/images/identitymanager/prodagent_iis5.webp)

5. ensure that IIS contains an SSL certificate, by accessing the home page of IIS server and
double-clicking on **Server Certificates**.

If the certificate isn't ready yet, generate an auto-signed certificate.

    ![IIS Server Certificate: Step 1](/images/identitymanager/prodagent_servercertificate1.webp)

If the certificate isn't there yet, import it by clicking on **Import** in the right-side menu, and specify the certificate's path and password.

    ![IIS Server Certificate: Step 2](/images/identitymanager/prodagent_servercertificate2.webp)

6. Add the certificate's URL to the site by right-clicking on the site, selecting **Edit Bindings**
and clicking on **Add**, then choosing `https` as type, `443` as port, specifying the server's URL (without the `https` part) as host name, and finally selecting the server certificate.

    ![IIS Server Certificate: Step 3](/images/identitymanager/prodagent_servercertificate3.webp)

Click **OK**.

If the server's certificate isn't available at this point, then ensure it was correctly imported in the previous step.

## Next Steps

To continue, [Set the Working Directory's Permissions](../../../user-guide/deploy/production-agent-installation/directory-permissions).

