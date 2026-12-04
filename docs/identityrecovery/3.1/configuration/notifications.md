---
title: "Notifications Page"
description: "Set up Identity Recovery email notifications for completed backup jobs, including SMTP server, encryption method, and sender details."
sidebar_position: 30
---

# Notifications Page

The Notifications page lets you configure notifications to send emails when a collection (backup) 
job completes. Only a user with the administrator role can configure notifications.

Click **Configuration** in the left pane. Then click the **Notification tab** on the Configuration
page to open the Notification page.

![Notifications Page](/images/identityrecovery/3.1/product/configuration/notifications_configuration.png)

**Step 1 –** Select the **Enable** checkbox to configure email notifications.

**Step 2 –** In the SMTP Settings section, configure the SMTP server. If the SMTP server doesn't
require authentication, you can leave the Account name and Account password fields blank.

- SMTP Server – The server and port information
- Account Name – Name of the account to use for accessing the mail server
- Account Password – Password for the account

**Step 3 –** From the Encryption method dropdown menu, select an encryption protocol to encode the
email notifications.

**Step 4 –** In the Send Email As section, configure the email address and display name to use for
sending email notifications.

- Email address – The email address that sends the notifications, for example: noreply@companyname.com
- Display name – Name that appears on the email notifications

**Step 5 –** Click the **Test** button to verify that the system has configured your notifications correctly.

**Step 6 –** Click the **Save** button to save the configurations.

The system has configured your notifications.

:::note
You can add notification recipients from the Domains page. See the
[Add a Domain](domain.md#add-a-domain) topic for additional information.

:::
