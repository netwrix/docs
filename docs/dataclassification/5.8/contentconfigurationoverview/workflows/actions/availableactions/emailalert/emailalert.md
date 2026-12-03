---
title: "Email Alert"
description: "Configure the Email Alert workflow action in Data Classification: set recipients, SMTP server details, and the email subject and body templates."
sidebar_position: 10
---

# Email Alert

This action sends an email to the list of provided email address(es). When you run the Workflow
wizard and select **Email Alert** as an action, the wizard prompts you to configure the
related settings.

![wizard_action_email_thumb_0_0](/images/dataclassification/5.8/admin/workflows/actions/wizard_action_email_thumb_0_0.webp)

When you configure the Workflow against a SharePoint source / group (or the generic
“All Sources” for SharePoint), the action optionally supports a dynamic recipient selection
against either the creator or last modifier of the document (provided by the SharePoint document
metadata).

Specify the following:

| Field                              | Settings to specify                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Specific recipients                | Specify email address to send the alert to. To enter multiple recipient, click **+** on the right.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Who should the email be sent from? | Specify email sender and SMTP server settings. You can select a pre-configured SMTP server (if any), or specify new connection parameters by clicking the + on the right — then in the **Email Server Details** dialog enter the following: <ul><li>Host—Enter your SMTP server address. It can be your company's Exchange server or any public mail server (e.g., Gmail, Yahoo).</li><li>Port—Specify your SMTP server port number.</li><li>Use SSL—Select this checkbox if your SMTP server requires SSL.</li><li>From Email—Enter the address that appears in the From field.</li><li>Username—Enter a user name for the SMTP authentication.</li><li>Password—Enter a password for the SMTP authentication. <br />**NOTE:** Netwrix recommends using the Test Configuration Settings option. The system sends a test message to the specified email address and informs you if it detects any problems.</li></ul> |


![action_email_smtp_thumb_0_0](/images/dataclassification/5.8/admin/workflows/actions/action_email_smtp_thumb_0_0.webp)

When finished, click **Save** to close the dialog and return to email action settings.

| Field               | Settings to specify                                                                                                                                                                                                                                  |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Email Subject       | Specify the template for email subject. The template can contain dynamic values from the crawled content (e.g. _[cs:PageUrl]_). **TIP:** You can select the corresponding fields from **Add a Merge Field** list on the right. |
| Email Body Template | Specify the template for email body. The template can contain dynamic values from the crawled content (e.g. _[cs:PageUrl]_). **TIP:** You can select the corresponding fields from **Add a Merge Field** list on the right.    |

To modify action settings for a specific workflow, select the workflow and use the Advanced UI
window, as described in the
[Modify Email Alert action settings](/docs/dataclassification/5.8/contentconfigurationoverview/workflows/actions/availableactions/emailalert/modifyemailalertaction.md) section.
