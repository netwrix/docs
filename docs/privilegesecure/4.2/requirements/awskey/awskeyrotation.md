---
title: "AWS KMS Key Rotation"
description: "Learn how to rotate an AWS KMS key in Netwrix Privilege Secure using the Rotate AWS Key tool by entering the access key, secret key, KMS key ARN, and region."
sidebar_position: 10
---

# AWS KMS Key Rotation

Organizations using AWS Key Management Service (AWS KMS) can configure Netwrix Privilege Secure to
rotate security keys. When creating an AWS KMS protection key for Privilege Secure, configuration
must start by creating a policy in AWS. Once a AWS policy is created, a connection to the AWS policy
can be configured using Privilege Secure Rotate AWS Key tool.

The AWS KMS key isn't used to encrypt the secret key, but is used to encrypt the key that is
used to encrypt the secret key.

## Rotate AWS Key

To rotate a AWS KMS Key.

**Step 1 –** Locate the KeyTools folder in the installation directory.

C:\Program Files\Stealthbits\PAM\KeyTools

**Step 2 –** Run the `SbPAM.RotateAwsKey` executable to launch the Rotate AWS Key wizard.

![AWS Connection Settings](/images/privilegesecure/4.2/accessmanagement/requirements/awsconnectionsettings.webp)

**Step 3 –** Enter the **Access key** and **Secret key** created for the AWS user assigned to the
AWS KMS key into the AWS Connection settings fields.

**Step 4 –** Enter the KMS key ARN into the KMS Key field.

**Step 5 –** Select the appropriate AWS region from the dropdown list.

![AWS Connection Settings Complete](/images/privilegesecure/4.2/accessmanagement/requirements/awsconnectionsettingscomplete.webp)

**Step 6 –** When all fields are completed, click the **Rotate** button to update all encrypted
values in the Privilege Secure system.

The tool takes a few minutes to run (especially on larger systems) and the log window shows
the results of the rotation.

:::note
If the AWS KMS key is rotated, there is no need to rotate the NPS key. Encrypted values
continues to be decrypted and any new encryption uses the updated AWS KMS key. If the AWS
user Access Key is rotated, rotate the NPS key to update it to use the new
Ids. Best practice for use of access keys is to rotate them regularly. **don't** delete the AWS
user Access Key without rotating the NPS key first.
:::


- **Step 1 –** Create a new access key.
- **Step 2 –** Rotate the NPS protect key to use the new access key.
- **Step 3 –** Delete old access key.

The KMS Key has been rotated.
