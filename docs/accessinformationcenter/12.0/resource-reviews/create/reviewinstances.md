---
title: "Review Instances"
description: "Run completed reviews again in Access Information Center, view earlier instances, and learn how false positives are treated."
sidebar_position: 10
---

# Review Instances

After a review is completed, you can run it again to create multiple instances. Each instance is identified by date timestamps indicating its start and end times.

:::info
Before running another review instance, ensure the most up to date information
is available to owners for review.
:::


![Manage Reviews page with completed review selected](/images/accessinformationcenter/12.0/resourcereviews/interfacerunagain.webp)

On the Manage Reviews page in the Resource Reviews interface, a review with a Completed status can
be started again. Select the review and click **Run Again**. The Create Review wizard opens without
the Review Type page. The review can be run as-is by navigating through the wizard with the **Next**
buttons, or you can modify as desired. Completing the wizard process restarts the review. See the
[Create Review Wizard](/docs/accessinformationcenter/12.0/resource-reviews/create/create.md) topic for additional information.

![Instance dropdown on Review Details page](/images/accessinformationcenter/12.0/resourcereviews/reviewinstances.webp)

Previous instances for a review can be viewed on the Review Details page. Select the instance from
the dropdown menu to show the details for it. See the
[Review Details Page](/docs/accessinformationcenter/12.0/resource-reviews/interface/interface.md#review-details-page) topic for additional information.

## Sensitive Data Review Instances

If a file was marked as false positive during a previous review and approved by the Review
Administrator, then the file was removed from the sensitive data reports and reviews for that
criteria type. The file can reappear in reports and reviews if it matches the other sensitive data
criteria.

Also, a file marked as a false positive in a previous review instance may appear in future review
instances if Netwrix Access Analyzer (formerly Enterprise Auditor) finds that it has been modified
and matches the selected criteria.
