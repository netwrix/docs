---
title: "Apply Mode or \"Apply Once and Drift\""
description: "Create PolicyPak File Associations Manager policies that apply once, so users can drift and choose their own application, such as Adobe Acrobat Reader."
sidebar_position: 60
---

# Apply Mode or "Apply Once and Drift"

You can also create policies that will enforce a given file association one time so that users can
then drift from your configuration and choose their own application.

:::note
For a video on applying policies only once, see
[PolicyPak File Associations Manager: Apply once (and drift)](/docs/policypak/components/fileassociationsmanager/videolearningcenter/gettingstarted/applyonce.md).
:::


Let's create a file association policy on the User side so that Adobe Acrobat Reader is the assigned
application for all its associated files.

![about_policypak_file_associations_27](/images/policypak/fileassociations/about_endpointpolicymanager_file_associations_27.webp)

Notice that you get a popup message alerting you that user-side file and protocol associations are
ignored on PolicyPak CSE versions older than 20.2.2361.

![about_policypak_file_associations_28](/images/policypak/fileassociations/about_endpointpolicymanager_file_associations_28.webp)

You can then choose all of the possible file types for Adobe Acrobat Reader.

![about_policypak_file_associations_29](/images/policypak/fileassociations/about_endpointpolicymanager_file_associations_29.webp)

Next choose the **Apply once (for policies)** option.

![about_policypak_file_associations_30](/images/policypak/fileassociations/about_endpointpolicymanager_file_associations_30.webp)

Once the policy has been enforced one time, users can then drift away from the deployed
configuration to make their own choices.

You can use this Apply once and drift approach for a single policy as well. Simply go to **Add** >
**New Policy** and click the **Apply** drop down menu and select **Once**.

![about_policypak_file_associations_31](/images/policypak/fileassociations/about_endpointpolicymanager_file_associations_31.webp)


