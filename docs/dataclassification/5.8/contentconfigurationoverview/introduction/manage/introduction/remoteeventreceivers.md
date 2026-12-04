---
title: "Deploying Remote Event Receivers for SharePoint"
description: "Learn how to deploy SharePoint remote event receivers in Data Classification to specific Site Collections or all of them by using source URLs and wildcards."
sidebar_position: 40
---

# Deploying Remote Event Receivers for SharePoint

The product processes SharePoint remote event receivers based on the source URL. You can deploy receivers to
specific Site Collections by including the source URL with no wildcard indicators (e.g.
“http://test.sharepoint.com/sites/Test”). You can also deploy receivers to all Site Collections by
including a wildcard indicator (e.g. “http://test.sharepoint.com\*”).

For event receivers you must configure a URL that is accessible to the SharePoint environment and uses a verifiable SSL certificate. Set the URL here: Configuration → Core →
Administration → Administration URL (note, advanced setting).

To deploy Remote Event Receivers:

1. Navigate to **Sources**→SharePoint→Settings→Deploy Remote Event Receivers.

    ![deployingremoteevents__thumb_0_0](/images/dataclassification/5.8/admin/sources/sharepoint/deployingremoteevents__thumb_0_0.webp)

2. Select **Add** to add the path. The **Details** panel displays.

    ![deployingremoteevents_2_thumb_0_0](/images/dataclassification/5.8/admin/sources/sharepoint/deployingremoteevents_2_thumb_0_0.webp)

3. Select **Save**.

:::note
You can select **Test** to validate and compare the correctness of the path you enter.
:::
