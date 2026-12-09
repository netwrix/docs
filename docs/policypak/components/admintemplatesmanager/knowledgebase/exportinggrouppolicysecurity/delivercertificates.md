---
title: "Can I use PolicyPak Cloud to deliver certificates ?"
description: "Learn how to deliver certificates with PolicyPak Cloud by exporting Public Key Policies from a GPO to XML, then uploading it to make a cert Trusted Root CA."
sidebar_position: 10
---

# Can I use PolicyPak Cloud to deliver certificates ?

It is possible to configure **Security Settings** > **Public Key Policies** as shown in this
example, by following thse steps:

**Step 1 –** Create a real GPO.

![663_1_q10-img-1](/images/policypak/cloud/security/580_1_q10-img-1.webp)

**Step 2 –** Export it using PP Settings Manager to an XML. See the
[PolicyPakCloud: How to deploy Microsoft Group Policy Settings using PolicyPak Cloud](/docs/policypak/configuration/delivery-methods/cloud/videos/gettingstarted/grouppolicysettings.md) topic
for additional information.

**Step 3 –** Uplaod it to PolicyPak Cloud. This would make the specified cert Trusted
Root CA on the target machines.

:::note
It is not possible to deploy (example), a `.PFX` file, which is basically a cert + private
key. This is also not possible with Group Policy itself.
:::


In summary, anything that's in **GP Security Settings** > **Public Key Policies** is also possible
once you export, then deploy using PPCloud or Netwrix PolicyPak
MDM.

Inside the exported XML you can see the certificate embedded like this and ready for use.

![663_2_q10-img-2](/images/policypak/cloud/security/580_2_q10-img-2.webp)


