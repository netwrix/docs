---
title: "Add Application"
description: "Learn how to add an Application in Privilege Secure so external entities can use the REST API, with a certificate serial number and API key."
sidebar_position: 20
---

# Add Application

Applications are a special type of user that allow external entities to interact with Privilege
Secure via the REST API interface. Capabilities within the product are identical to standard users
with the exception that Applications aren't able to log on through the product UI. Each Application
has a unique name that is used to identify the application calling the API; authentication is via a
combination of certificate serial number and API key.

![addapplication](/images/privilegesecure/4.2/accessmanagement/admin/policy/add/addapplication.webp)

To add an Application to an Access Policy.

**Step 1 –** Navigate to the **Users & Groups** page.

**Step 2 –** Click **Add Application**.

**Step 3 –** Enter a new Application Name in the provided field. This displays to represent
the application.

**Step 4 –** Enter a Certificate Serial Number in the provided field. This is the serial number of
the client certificate used to authenticate the application. The certificate should be signed by a
Certificate Authority (CA). Ensure the certificate is trusted by IIS by adding the CA trusted root
certificate to the Trusted Root Certification Authorities on the Privilege Secure server.

**Step 5 –** Enter the API Key. This is the unique key used as part of Application authentication.

**Step 6 –** Click the **Save** button when finished.

The new Applicationhas been added to the Users & Groups page.
