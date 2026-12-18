---
title: "Configure a SAML connector"
description: "Add a Security Assertion Markup Language (SAML) identity provider to Privilege Secure so users can sign in to the console with single sign-on."
sidebar_position: 40
---

# Configure a SAML connector

A Security Assertion Markup Language (SAML) connector lets users sign in to the Netwrix Privilege Secure for Access Management (Privilege Secure) console through a SAML identity provider (IdP). Examples are Active Directory Federation Services (AD FS) and Microsoft Entra ID. The console shows an **Or login using** button for each SAML connector.

This page covers the connector fields, the values to register at the IdP, and the template files to protect during an upgrade. For the other connector types, see [Authentication methods](/docs/privilegesecure/26.12/configuration/authentication/overview.md).

## Prerequisites

- You have the Administrator role. Only administrators can manage authentication connectors.
- You can create an application (a relying party) at the SAML IdP. Register the values in [Register Privilege Secure at the IdP](#register-privilege-secure-at-the-idp) before you test the connector in the wizard.
- The console is reachable at `https://<nps-server>:6500`, and the browsers that sign in trust its web certificate. See [Replace the web console certificate](/docs/privilegesecure/26.12/configuration/certificates.md) and [Ports](/docs/privilegesecure/26.12/requirements/ports.md).

## Add a SAML connector

1. Select **Configuration** > **Authentication** in the left navigation.
1. Click the **+** button at the top of the connector list.
1. Enter a name in **Enter Authentication Connector Name**, for example `corporate-saml`. The **Connector Type** list stays unavailable until you enter a name.
1. (Optional) Enter a **Description**.
1. In **Connector Type**, select **SAML**.
1. Enter the connector settings, using the wizard or manual entry. See the next two sections.
1. Click **Save**.

![A new authentication connector named corporate-saml with the Connector Type list set to SAML, showing the Configuration Wizard and Manually Enter Data buttons.](/images/privilegesecure/26.12/configuration/authentication-saml-connector.webp)

### Enter the settings manually

Click **Manually Enter Data** to show the fields. The button changes to **Hide Data**.

| Field | Description |
| --- | --- |
| **Login URI**\* | The sign-in address of the SAML IdP. An incorrect value generally returns a 404 error. |
| **Name ID Policy**\* | The name identifier format that Privilege Secure requests: **Transient Identifier** or **Unspecified**. If you leave it empty, Privilege Secure requests **Transient Identifier**. |
| **Login Format**\* | The Active Directory attribute that identifies the user: **sAMAccountName** (default), **User Principal Name**, **Email Address**, or **SID**. |
| **User Claim**\* | The claim in the IdP response that identifies the user. |
| **Check Certificate** | Select to have Privilege Secure validate the signature on the IdP response. |
| **Certificate** | The IdP signing certificate. Enter it when **Check Certificate** is selected. |
| **Logout URI**\* | The address that signs the user out of the IdP. |
| **Use Remote Access Gateway** | Select to make the connector available only for sign-in through the Remote Access Gateway portal. The connector doesn't work on the console. See [Use a connector with the Remote Access Gateway](#use-a-connector-with-the-remote-access-gateway). |

An asterisk marks a required field.

**User Claim** and **Login Format** work together to find the user. Privilege Secure reads the value from the IdP response and looks for a user whose **Login Format** attribute equals that value, ignoring case. For **User Claim**, enter `Subject:NameID` to use the subject name identifier of the response. Enter any other name to use the claim with that name. If the response has no such claim, the sign-in fails.

For **Logout URI**, use the simple sign-out address of the IdP that accepts a post-logout redirect parameter. Don't use a SAML single logout (SLO) endpoint. For Microsoft Entra ID, the address has this form:

```text
https://login.microsoftonline.com/common/oauth2/logout?post_logout_redirect_uri
```

For other IdPs, use the equivalent address from the IdP documentation, for example `https://<idp-host>/login/signout?fromURI`.

### Use the Configuration Wizard

Click **Configuration Wizard** to enter and test the settings step by step.

The wizard has four pages. **Next >** is enabled after the step is complete.

1. **Configure Client**. Enter the **Signin URI** of the IdP. The page also shows the **Callback Address** and **CORS** (Cross-Origin Resource Sharing) values to register at the IdP. Click **Test Connection** to open the IdP sign-in page. Don't sign in at this step.
1. **Test Login**. Select the **Name ID Policy**. Optionally select **Check Certificate** and enter the **Certificate**. Click **Login**, and sign in with a valid IdP account.
1. **Configure Id Mapping**. The wizard lists each **Field** that the IdP returned, with an **Example Value**. Select the row of the field that holds the user identifier, and click **Select**. Then select the **Login Format** that matches it in Active Directory.
1. **Test Logout**. Enter the **Signout URI**, and click **Test Log Out**. When the sign-out returns to the wizard, click **Finish**.

The wizard shows a summary of the SAML settings. Click **Okay** to close the wizard, and click **Save** on the **Authentication** page.

## Register Privilege Secure at the IdP

Create an application at the IdP, and register these values. The wizard shows both values for your server.

| Value | Format |
| --- | --- |
| Identifier (Entity ID) | `sbpamsaml.stealthbits.com`, unless you changed it. See [Use a different Entity ID](#use-a-different-entity-id). |
| Callback address (reply URL, or Assertion Consumer Service URL) | `https://<nps-server>:6500/samlSigninCallback` |
| CORS (allowed origin) | `https://<nps-server>:6500` |

The wizard builds the callback and CORS values from the address in the browser. Open the console at `https://<nps-server>:6500` before you open the wizard so the values carry the correct host name and port. The wizard doesn't show the Entity ID.

Privilege Secure sends the sign-in request to the **Login URI** as a `SAMLRequest` query parameter (HTTP-Redirect binding) and doesn't sign the request. The request doesn't name a callback address, so the IdP sends its response to the reply URL registered for the application. The IdP must post the response to the callback address (HTTP-POST binding).

For step-by-step IdP recipes, see:

- [Add Active Directory Federation Services as an authentication connector (SAML)](/docs/kb/privilegesecure/authentication-and-mfa/add-active-directory-federation-services-ad-fs-as-an-authentication-connector-saml)
- [Add Microsoft Entra ID as an authentication connector (SAML)](/docs/kb/privilegesecure/authentication-and-mfa/add-microsoft-entra-id-as-an-authentication-connector-saml)

## Assign users to the connector

Open a user on the **Users & Groups** page, select the **Authentication Connector** tab, and choose the SAML connector. Privilege Secure refuses an external sign-in when the user isn't assigned to the connector.

The `StrictExternalAuth` setting controls this check. Its default is `true`, and Privilege Secure reads it from the web service configuration. Privilege Secure matches the user to the connector through the user's own assignment. When the user has none, it uses the first group that has a connector. When the check fails, Privilege Secure refuses the sign-in.

To make the SAML connector the default or the only sign-in method, or to show the password fields again with `?adlogin=1`, see [Default and exclusive connectors](/docs/privilegesecure/26.12/configuration/authentication/overview.md#default-and-exclusive-connectors).

A SAML sign-in completes the sign-in. Privilege Secure doesn't ask a user who signs in through a SAML connector for a second factor. To require multi-factor authentication (MFA) for these users, enforce it at the IdP. See [Sign-in factors](/docs/privilegesecure/26.12/configuration/authentication/overview.md#sign-in-factors).

## Use several SAML connectors

Several SAML connectors can be active at the same time. Adding a connector doesn't require you to turn off or delete another one. For example, after an acquisition, users from `<domain-a>` can keep their SAML connector while users from `<domain-b>` sign in through a second connector to their own IdP.

- **Users pick the connector on the sign-in page.** The sign-in page shows one button for each connector, labeled with the connector name, under **Or login using:**. Give each connector a name that users recognize, for example `Contoso SSO` and `Fabrikam SSO`.
- **Each user can use only the assigned connector.** Assign each user or group to its own connector on the **Authentication Connector** tab. A user who selects another connector's button is refused while `StrictExternalAuth` is `true`. See [Assign users to the connector](#assign-users-to-the-connector).
- **A default or exclusive connector hides the other buttons.** Only one connector can be the default or the exclusive connector. With a default connector, users click **Login with a different account** to see the other connectors. With an exclusive connector, the other connectors can't be used. Don't set an exclusive connector when users need more than one connector.
- **Pick a Login Format whose values are unique across domains.** Privilege Secure looks up the user in every synchronized domain and takes the first account whose **Login Format** attribute matches. If two domains can hold the same `sAMAccountName`, use **User Principal Name**, **Email Address**, or **SID**.
- **All SAML connectors on a server send the same Entity ID.** The Entity ID comes from a template file that applies to the whole server. If both connectors use applications in the same IdP tenant, check that the IdP accepts two applications with the same identifier. See [Use a different Entity ID](#use-a-different-entity-id).
- **Start the sign-in from the Privilege Secure sign-in page.** A sign-in started from the button carries the connector in the request. A sign-in started from the IdP portal (IdP-initiated) makes Privilege Secure find the connector from the IdP issuer, which can fail when several connectors exist.

{/* TODO verify: IdP-initiated sign-in with two or more SAML connectors. Code matches the connector whose Login URI contains the last path segment of the IdP issuer and expects exactly one match; an issuer that ends with "/" (Microsoft Entra ID) yields an empty segment. Confirm in the lab whether IdP-initiated sign-in fails, and whether to keep this bullet. */}

## Use a connector with the Remote Access Gateway

A connector marked **Use Remote Access Gateway** works only when users sign in through the Remote Access Gateway portal. A connector that isn't marked works only on the console. To offer SAML sign-in in both places, create one connector for each.

## SAML template files

Two template files are in the `Web` folder of the installation, `C:\Program Files\Stealthbits\PAM\Web\`:

- `SamlRequestTemplate.xml` is the sign-in request. Privilege Secure reads it each time a user starts a SAML sign-in and sends its `<saml:Issuer>` value as the Entity ID.
- `SamlSignoutTemplate.xml` is a SAML logout request. Privilege Secure doesn't use it. Sign-out goes to the **Logout URI** of the connector instead.

The files apply to every SAML connector on the server.

### Use a different Entity ID

Change the Entity ID when the IdP needs a unique identifier for each application. For example, one IdP tenant serves four Privilege Secure servers: proof of concept, development, test, and production. Give each server its own Entity ID, such as `nps-dev.<your-domain>` and `nps-prod.<your-domain>`.

1. On the Privilege Secure server, back up `C:\Program Files\Stealthbits\PAM\Web\SamlRequestTemplate.xml`.
1. Open the file in a text editor as an administrator.
1. Replace the value of the `<saml:Issuer>` element, and save the file. Change nothing else.

   ```xml
   <saml:Issuer>nps-dev.<your-domain></saml:Issuer>
   ```

1. At the IdP, enter the same value as the Identifier (Entity ID) of the application for this server.
1. Sign in through the connector to test the change.

The change applies to the next sign-in, without a restart, because Privilege Secure reads the file for each request. To keep the two files consistent, you can put the same value in `SamlSignoutTemplate.xml`, which has no effect on sign-in or sign-out.

{/* TODO verify: lab-confirm that an edited Issuer takes effect without iisreset or a service restart (code reads the file on every request; QA's own test runs iisreset after the edit). */}

Each server reads its own copy of the file. When several servers serve the same environment, such as a High Availability pair, make the same change on each of them. After every upgrade, check that the file still holds your value.

### Protect the template files during an upgrade

If you customized either file, back up both before you upgrade. Installations of 26.03.2 and later mark both files so that an upgrade keeps modified copies. Upgrades from earlier releases overwrote them, and single sign-on failed until the files were restored. See [Upgrade Privilege Secure](/docs/privilegesecure/26.12/install/upgrade.md).

## Troubleshoot a SAML sign-in

- If the IdP page returns a 404 error, check **Login URI** and the IdP application address.
- If the IdP returns a 500 error after the redirect, the IdP doesn't allow the **CORS** value. Register the origin at the IdP.
- If the sign-in succeeds at the IdP but fails in Privilege Secure, check **Login Format** and **User Claim**, and check that the user is assigned to the connector.
