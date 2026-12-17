---
title: "Browser extension"
description: "Find out what the Privilege Secure browser extension does, which browsers it supports, and how to install it from Chrome Web Store or Edge Add-ons."
sidebar_position: 10
---

# Browser extension

The Netwrix Privilege Secure browser extension lets you start and manage web sessions from your browser toolbar. You sign in to the extension with your Privilege Secure account. Then you pick a website activity that an access policy gives you, and open the site in a recorded, time-limited session.

This page describes the extension version in the Chrome Web Store and Microsoft Edge Add-ons, build 25.8.26.

## What the extension does

With the extension, you can:

- Sign in to Privilege Secure from the extension popup with your credentials, multi-factor authentication (MFA), or an OpenID Connect provider that your administrator configured.
- See the website activities that your access policies give you, and start a session for one of them.
- Fill the managed account's credentials into the site's sign-in form, or copy the username and password to the clipboard.
- Watch the time remaining in the session. A **REC** icon shows on the extension when the page is being recorded.
- Extend or end a session from the extension.

To open an RDP or SSH resource from outside your network, use the Remote Access Gateway instead. See [Remote Access Gateway browser sessions](/docs/privilegesecure/26.12/remote-access-gateway/user-guide/browser-sessions.md).

## How web sessions work

A web session runs in your own browser, in a tab that the extension controls. The extension doesn't route the website traffic through a Privilege Secure server. Your browser connects to the website directly, so the website must be reachable from your computer. These steps describe what happens:

1. You start an activity from the extension. Privilege Secure checks your access policy and starts an activity session on the server. If the policy requires approval, the session waits for it.
2. The extension opens the website in a tab and fills in the managed account's credentials, or leaves them for you to fill in, depending on the connection profile.
3. The extension records the tab while the session runs, sends the recording to Privilege Secure, and shows a **REC** icon.
4. The extension stays connected to the Privilege Secure server. If the connection drops, or you end the session, the extension closes the session and locks the tab.

{/* TODO verify: with R&D that website traffic never passes through a Privilege Secure server. To segment a web application behind Privilege Secure, use the Remote Access Gateway or a network control, not the browser extension. */}

The extension decides which pages belong to a session by the URLs and match types on the website resource. A tab whose address matches the resource, but that doesn't have a running session, shows the message "Please start the session for this tab". See [Why a tab is locked](#why-a-tab-is-locked).

## Use separate browser profiles for privileged and regular accounts

A website that signs you in with one account at a time, such as the Microsoft Entra ID or Azure portal, keeps its sign-in in the browser profile. If you use the extension in the same profile as your everyday account, the privileged sign-in and your regular sign-in can replace each other. To keep them apart:

- Select **Clear Website Data Before Start** and **Clear Website Data After Stop** in the connection profile for the activity. The extension then clears the site's cookies and cache when the session starts and when it ends. See [Connection profiles](/docs/privilegesecure/26.12/configuration/access-policies/connection-profiles.md).
- Install the extension in a dedicated browser profile, such as a Chrome or Edge profile named for privileged work, and start web sessions only from that profile. Use your regular profile for work that needs your regular account, such as SharePoint.

{/* TODO verify: with R&D that a dedicated browser profile is the supported way to keep a privileged and a regular sign-in apart, and whether the extension is supported in InPrivate or incognito windows. */}

## Why a tab is locked

The extension locks a tab when the address matches a website resource and the tab has no running session. It covers the page with a message and blocks input. A lock on pages you didn't expect usually means the website resource matches more than it should.

Each website resource has one or more URLs, and each URL has a **Match Type**. **Domain** matches every address in the domain, so a resource for `login.microsoftonline.com` can also lock other pages on that domain. To lock fewer pages, use a narrower **Match Type**, such as **Host**, **Starts With**, or **Exact**, or add a URL with the **Never** match type for pages the extension must leave alone. See [Websites](/docs/privilegesecure/26.12/resources/websites.md#manage-website-urls).

To unlock a tab for a session you have running, right-click the page and select **Activate session in this tab**. To clear the lock after a session ended, close the tab.

{/* TODO verify: the exact lock message wording for each case, and whether a **Domain** match covers subdomains of the registered domain. */}

## Browser requirements

The extension works in these browsers:

- Google Chrome 116 or later
- Microsoft Edge 116 or later

Firefox isn't supported. For all client requirements, see [Client requirements](/docs/privilegesecure/26.12/requirements/client.md).

## Install the extension

1. In Chrome, open the [Netwrix Privilege Secure page in the Chrome Web Store](https://chrome.google.com/webstore/detail/stealthbits-privileged-ac/ihnkofmplfbejdomofnhlhhaaaoamadj). In Edge, open the [Netwrix Privilege Secure page in Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/stealthbits-privileged-ac/flpcdjheolnofamggbinbnhcmomenhac).
2. Select the install button and accept the permission prompt.
3. Pin the extension to the toolbar so you can open it at any time.

After you install the extension, its icon appears in the browser toolbar. In Edge Add-ons, the publisher is listed as Stealthbits Technologies, Inc.

The extension asks to read and change data on the sites you visit. It needs this permission to fill credentials into sign-in forms and to lock and record the session page.

After you install the extension, sign in and start a session. See [Use the browser extension](/docs/privilegesecure/26.12/user-guide/browser-extension/use-browser-extension.md).
