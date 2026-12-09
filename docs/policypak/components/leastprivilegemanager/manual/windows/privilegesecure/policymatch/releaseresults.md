---
title: "Credential Release Results"
description: "See how to launch an application with Run with Netwrix Privilege Secure, sign in with Active Directory credentials and Two-Factor, and run it as another user."
sidebar_position: 20
---

# Credential Release Results

To see the action, right-click on the application and choose **Run with Netwrix Privilege Secure**
(or double-click it if the **Apply on demand** option was unchecked.

![credential_release_results](/images/policypak/integration/privilegesecure/credentialbased/credential_release_results.webp)

You’ll launch the process as `EastSalesUser1`, and give your Active Directory credentials,
Two-Factor (brokered by Netwrix Privilege Secure) and wait for the Activity Session to be created.

![credential_release_results_1](/images/policypak/integration/privilegesecure/credentialbased/credential_release_results_1.webp)

The result is that NotepadP is launched as `EastSalesAdmin9`. Because Netwrix Privilege Secure is
brokering the operation and the Netwrix PolicyPak Least Privilege
Manager client is changing the context to that user.

![credential_release_results_2](/images/policypak/integration/privilegesecure/credentialbased/credential_release_results_2.webp)



