---
title: "Certificate Management Wizard"
description: "Create signing requests and install signed certificates so Threat Prevention Enterprise Manager uses your own certificate authority."
sidebar_position: 80
---

# Certificate Management Wizard

The Certificate Management Wizard is a standalone component that configures Threat Prevention
Enterprise Manager to use custom managed certificates that an external certificate authority
creates and signs. This provides customers with the option to use certificates signed by their
certificate authority instead of the default certificate authority in Threat Prevention Enterprise
Manager.

:::note
As a requirement for using custom managed certificates, you must provide the Enterprise
Manager server DNS name, hostname, or FQDN (instead of the IP address) when installing the
following:
:::


- Threat Prevention server
- Remote instance of the Administration Console
- Agent

See the
[Administration Console and Agent Not Communicating with the Enterprise Manager ](/docs/threatprevention/8.1/troubleshooting/enterprisemanagercommunication.md)topics
for additional information.

**How to use the Certificate Management Wizard**

You must run the Certificate Management Wizard twice to perform two actions.

- The first action creates and exports certificate signing requests to a specified folder.
- The second action installs the signed certificate and configures Threat Prevention Enterprise
  Manager to trust client certificates signed by the customer's certificate authority.

The Certificate Manager Wizard application, `SICertMgr.exe`, is available in the following folder:

**...\Netwrix\Netwrix Threat Prevention\SIEnterpriseManager**

The Threat Prevention installer generates default certificates in the following
folder:

**...\Netwrix\Netwrix Threat Prevention\SIEnterpriseManager\CertsInfo**

## Create a Certificate Signing Request

To create and export a certificate signing request to a specified folder:

**Step 1 –** Identify the certificate authority you will use to generate the signed certificates.

**Step 2 –** Open the Services explorer window (services.msc) and stop the Netwrix Threat Prevention
Enterprise Manager service.

**Step 3 –** Navigate to the directory containing `SICertMgr.exe`. Right-click the application
and select **Run as Administrator**. The Certificate Management Wizard opens.

![Certificate Management Wizard on the Select Action page](/images/threatprevention/8.1/install/selectaction.webp)

**Step 4 –** On the Select Action page, select **Create Certificate Signing Requests**. This
action creates and exports a certificate signing request to a designated folder. Click **Next**.

![Certificate Management Wizard on the Select Components page](/images/threatprevention/8.1/install/selectcomponents.webp)

**Step 5 –** On the Select Components page, click **Next** to proceed with creating a certificate
signing request for the Enterprise Manager.

![Certificate Management Wizard on the Export Certificate Signing Requests to page](/images/threatprevention/8.1/install/exportcertificate.webp)

**Step 6 –** On the Export Certificate Signing Requests to page, select the folder to place the
certificate request file. Click **Next** to generate the file.

The wizard creates and places the following file in the specified folder:

- em-csr.pem

The wizard places the following files in the
`...\Netwrix\Netwrix Threat Prevention\SIEnterpriseManager\CertsInfo` folder:

- Secret.dpapi
- Ca-crt.pem
- Ca-key.pem (absent if custom signed)
- Em-crt.pem (private key)
- EM-key.pem (private key)

![Certificate Management Wizard on the Certificate Signing Requests Created page](/images/threatprevention/8.1/install/csrfilescreated.webp)

**Step 7 –** The Certificate Signing Requests Created page opens when the wizard has created the
certificate signing request. Click **Finish**.

**Step 8 –** Copy the signed certificates from the SI-CSR-Files folder to your certificate authority
and generate the signed certificates.

:::note
The procedure to sign the certificates varies based on the certificate authority you use.
:::


**Step 9 –** Copy the signed certificates from your certificate authority and paste them to any
folder on the Threat Prevention server.

When copied, run the Certificate Management Wizard again to complete the certificate signing
requests.

## Complete a Certificate Signing Request

To complete a certificate signing request:

**Step 1 –** Navigate to the directory containing `SICertMgr.exe`. Right-click the application
and select **Run as Administrator**. The Certificate Management Wizard opens.

![Certificate Management Wizard on the Select Action page](/images/threatprevention/8.1/install/selectactioncomplete.webp)

**Step 2 –** On the Select Action page, select **Complete Certificate Signing Requests**. This
action installs the signed certificate and configures Threat Prevention Enterprise Manager to trust
the client certificate signed by the customer's certificate authority. Click **Next**.

![Certificate Management Wizard on the Import Signed Certificates page](/images/threatprevention/8.1/install/importsignedcertificates.webp)

**Step 3 –** On the Import Signed Certificates page, select the folder containing the signed
certificates. Then click **Next**.

![Certificate Management Wizard - Import Certificate Authority Certificates page](/images/threatprevention/8.1/install/importcertificateauthority.webp)

**Step 4 –** On the Import Certificate Authority Certificates page, select the PEM file containing
your certificate authority's root and intermediate certificates. Click **Next**.

![Certificate Management Wizard on the Certificates Import page](/images/threatprevention/8.1/install/certificatesimported.webp)

**Step 5 –** The Certificates Import page displays the number of files imported. Click **Finish** to
close the wizard.

The wizard imports the "\*.pem" files to the following folder:
`...\Netwrix\Netwrix Threat Prevention\SIEnterpriseManager\CertsInfo`

**Step 6 –** Restart the Threat Prevention Enterprise Manager service.

You have now configured Threat Prevention to use certificates signed by the customer's
certificate authority.
