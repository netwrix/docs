---
title: "Email"
description: "Configure Threat Prevention email notifications by setting the mail server, port, TLS, sender, and recipients, then send a test email to verify."
sidebar_position: 40
---

# Email Page

Use the Email page within the Integrations interface to configure the application to send
email notifications.

Use the gear icon in the upper right corner of the console to open the Configuration menu. Then
select **Integrations** to open the Integrations interface.

Click **Email** in the navigation pane.

![Integrations interface on the Email page](/images/threatprevention/8.1/reportingmodule/configuration/integrations/page_3.webp)

The page has the following information:

- Enabled – Indicates whether email notifications are functioning
- Mail Server – The IP address or server name of the mail server that the application uses to send
  email notifications
- Port – The Port used by the mail server
- Use TLS – Indicates whether the TLS protocol is in use for email notifications
- Ignore Certificate Errors – Indicates whether the application ignores certificate errors when
  sending email
- User Name – The user name of the credentials that the application uses when TLS is enabled
- Password – The password for the credentials that the application uses when TLS is enabled
- Send From Address – The email address that appears as the sender of notifications
- Send Alerts To – The email address(es) that will receive alert notifications, use a semicolon as a
  seperator
- Subject – The subject line of the alert notification, which can contain data variables
- URL – The URL to the application console that the email includes as a link
- Send Test Email – Click **Send Test Email** to send a test notification to the configured email
  address(es)

## Configure Email Notifications

To configure email notifications:

**Step 1 –** Use the gear icon in the upper right corner of the console to open the Configuration
menu. Then select **Integrations** to open the Integrations interface.

**Step 2 –** On the Integrations interface, click **Email** in the navigation pane.

![Integrations interface on the Email page showing details](/images/threatprevention/8.1/reportingmodule/configuration/integrations/details_3.webp)

**Step 3 –** Toggle the Enabled button to **ON**, which enables the Send Test Email button.

**Step 4 –** Enter the following information:

- Mail Server – Enter the IP address or server name of the mail server that the application uses to send
  email notifications
- Port – Enter the Port used by the mail server. The default port is 25.
- Use TLS – Toggle the button to **ON** if you want to enable TLS protocol is in use for email
  notifications
- Ignore Certificate Errors – When **ON**, the application ignores certificate errors when sending email
- User Name – If applicable, enter the user name of the credentials that the application uses when
  TLS is enabled
- Password – If applicable, enter the password for the credentials that the application uses when
  TLS is enabled
- Send From Address – Enter the email address that appears as the sender of notifications
- Send Alerts To – Enter the email address(es) that will receive alert notifications, use a
  semicolon as a seperator
- Subject – Enter the subject line of the alert notification, which can contain data variables. By
  default, this includes the [Threat Type] variable.
- URL – Enter the URL to the application console that the email includes as a link. By default,
  this is set to `http://localhost:8080/`.

:::info
When first configuring email notification, enter your email in the Send Alerts To
field for the connection test completed in Step 4. After the test is successful, replace your email
with the recipients you want.
:::


**Step 5 –** Click **Send Test Email** to send a test notification to the configured email
address(es). Validate the email was sent by checking that the recipient received the email.

**Step 6 –** Click **Save Settings** to commit the changes.

Email notifications are now configured.
