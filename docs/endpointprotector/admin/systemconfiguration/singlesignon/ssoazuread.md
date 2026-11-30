---
title: "Single Sign On (SSO) Conﬁguration with Azure AD"
description: "Set up Single Sign On for Endpoint Protector with Azure AD: create an enterprise application, configure SAML settings, exchange certificates, and assign users."
sidebar_position: 10
---

# Single Sign On (SSO) Configuration with Azure AD

Single Sign On (SSO) streamlines user authentication by enabling access to multiple applications
with a single set of credentials. This guide explains how to configure SSO with Azure Active
Directory (AD), enhancing security and improving user access across your organization’s
applications.

## Configuring SSO with Azure AD

Setting up Single Sign-On (SSO) with Azure AD integrates your server with Azure's authentication
services. By configuring system settings, activating SSO, and choosing a login user, you prepare
your server for seamless integration. This guide covers setting up a new enterprise application in
Azure, configuring SAML settings, and syncing data between your server and Azure AD. Follow these
steps to activate Single Sign-On with Azure AD.

**Step 1 –** Navigate to **System Conﬁguration** > **System Settings** > **Single Sign On**.

**Step 2 –** After you activate Single Sign On, select a **Failover Login User** from the dropdown.
Endpoint Protector selects the root user by default.

![Single Sign On Conﬁguration with Microsoft Entra ID ](ssomicrosoftentraid.webp)

After these steps are complete, a Single Sign On subsection appears in the System Configuration section.

:::note
You can't delete the Failover Login User you selected from Endpoint Protector Server
while it is selected. You can't activate Single Sign On without a Failover Login User.
:::


**Step 3 –** Select the **Provider** to view Single Sign On subsections.

![Single Sign On Conﬁguration with Microsoft Entra ID](ssomicrosoftentraidtwo.webp)

**Step 4 –** Navigate to portal.azure.com and login.

**Step 5 –** Navigate to **Azure Active Directory**.

**Step 6 –** Create a **New Enterprise Application**:

![Microsoft Entra ID](entraidenterpriseapplication.webp)

- Click **Create your own application** to add an new application.

![Create Your Own Application](entraidcreateapplication.webp)

- Give the application a name.
- Select **Integrate any other application you don’t ﬁnd in the gallery**.
- Click **Create**.

![Integrate any other application you don’t ﬁnd in the gallery](entraidintergrateapplication.webp)

**Step 7 –** From the left-hand menu Navigate to Single sign-on and then select the **SAML** method.

![Entra ID  Single Sign On](entraidsso.webp)

**Step 8 –** To edit Basic SAML Conﬁguration, open the Single Sign On page from the Endpoint
Protector Server and copy/paste the data from the Single Sign On page on the **Basic SAML
Conﬁguration** page.

![Entra ID SAML](entraidsaml.webp)

**Step 9 –** On the Basic SAML Configuration page, delete the default value in the Identifier (Entity ID) field.

![Basic SAML Conﬁguration page](entraidbasicsamlconf.webp)

:::tip
Before you copy the values in the next step, ensure you set the Service Provider to **Domain** (see [Single Sign On](/docs/endpointprotector/admin/systemconfiguration/singlesignon/singlesignon.md)). Values based on an IP address stop working when the server address changes.
:::

**Step 10 –** From the Single Sign On page on the Endpoint Protector Server:

- Copy the data from the Service Provider's Entity ID field and paste it into both the Identifier
  (Entity ID) and Reply URL (Assertion Consumer Service URL) fields on the Basic SAML Configuration
  page in Microsoft Azure. Finally, set it as Default.

![On the Endpoint Protector Server Copy the data from Endpoint Protector Service Provider](entraidbasicsamlconftwo.webp)

- Copy the Login URL from the Single Sign-On and paste it into the Sign-On URL field on the Basic
  SAML Configuration page in Microsoft Azure.

![On the Endpoint Protector Server Copy the data from Endpoint Protector Service Provider](entraidbasicsamlconfthree.webp)

- Copy the Logout URL from the Single Sign-On and paste it into the Logout URL field on the Basic
  SAML Configuration page in Microsoft Azure.

![On the Endpoint Protector Server Copy the data from Endpoint Protector Service Provider](entraidbasicsamlconffour.webp)

**Step 11 –** Click **Save** to save the settings without testing Single Sign On yet.

**Step 12 –** Navigate to Step 3 on the SAML Signing Certificate page and click **Edit**.

![Edit SAML Signing Certiﬁcate](editsamlsigningcert.webp)

**Step 13 –** Change the Signing Algorithm to SHA-1 and click **Save**.

![Edit SAML Signing Certiﬁcate](editsamlsigningcerttwo.webp)

**Step 14 –** In Step 3 of the SAML Signing Certificate, download the **Certificate (Base64)**.

![Download Certiﬁcate (Base64).](entraidownloadcert.webp)

**Step 15 –** Open the downloaded certiﬁcate with a text editor and copy the content inside it.

**Step 16 –** Paste the content into the **Security Certificate** field under the Single Sign-On
section in the System Configuration of the Endpoint Protector Server.

![Open the downloaded certiﬁcate with a text editor and copy the content inside it](pastesecuritycert.webp)

**Step 17 –** Return to the Azure **SAML-based Sign-On** page, proceed to Step 4 ("Set up your
application"), and copy the Azure AD Identifier.

**Step 18 –** Navigate to the Endpoint Protector Server **System Conﬁguration > Single Sign On >
Identity Provider, Azure AD Identiﬁer** and paste the data from the previous step.

![Microsoft Entra ID Identifier](entraidindetifier.webp)

**Step 19 –** Return to Azure SAML-based Sign On page and reach Step 4, Set up “your application”
and copy Login URL.

**Step 20 –** Switch to the Endpoint Protector Server, **System Conﬁguration** > **Single Sign
On** > **Identity Provider** > Login URL and paste the data from the previous step.

![ Login URL](entraidloginurl.webp)

![Logout URL](entraidlogouturl.webp)

**Step 21 –** Generate the Failover Login URL from Endpoint Protector Server **System
Configuration** > **Single Sign-On** > **Failover Login URL** and **Save** it.

![Failover Login URL](failoverloginurl.webp)

**Step 22 –** **Save** the settings on the Single Sign On page from the Endpoint Protector Server.

**Step 23 –** Switch to Azure, Select **Users and groups** from the left menu.

![Users and groups](entraidusergroups.webp)

**Step 24 –** Go to **Add user/group** > **none Selected**, search for the Azure User, then
**Select**, and **Assign**.

![Add user/group](entraidaddusergroup.webp)

![Add user/group](entraidusergroupstwo.webp)

![Add user/group](entraidusergroupsthree.webp)

![Add user/group](entraidusergroupsfour.webp)

**Step 25 –** Assign the user to the application. You can now log into Endpoint Protector with Azure.

**Step 26 –** Log out of the Endpoint Protector Server and log back in. Endpoint Protector redirects the administrator to
http://login.microsoftonline.com/ for the Azure login process.
