---
title: "Upgrade to Directory Manager 11"
description: "Follow the Upgrade wizard steps to move from GroupID 10 SR2 to Directory Manager 11.1, including certificate checks and identity store setup."
sidebar_position: 10
---

# Upgrade to Directory Manager 11

:::note
This page is kept for archive purposes. When you plan an upgrade, use the
[Directory Manager 11.2 upgrade documentation](https://docs.netwrix.com/docs/directorymanager/11_2/install/upgrade/).
:::

This topic describes how to upgrade to Directory Manager 11.1 from GroupID 10 SR2.

:::note
You can upgrade to Directory Manager 11.1 only from GroupID 10 SR2. If you use GroupID 9 or a
GroupID 10 release earlier than SR2, first upgrade to GroupID 10 SR2.
:::

Step 1 – To launch the Upgrade wizard, click **Next** on the GroupID Successfully Configured page of
the Configuration Tool.

**OR**

Click **Start** > **Imanami** > **GroupID Upgrade Tool 11.0**.

Step 2 – Read the welcome message and click **Next**.

![Welcome page](/images/directorymanager/11.1/install/upgrade/1-welcome.webp)


Step 2.1: Verify SSL/TLS Certificates

**CRITICAL PRE-UPGRADE STEP**

Before proceeding with the upgrade, verify that all SSL/TLS certificates used for LDAP connections and authentication services are properly configured:

**Verification Steps:**

1. **Verify certificate installation:**
   - Open Certificate Manager: `certlm.msc`
   - Navigate to: **Trusted Root Certification Authorities** → **Certificates**
   - Confirm all required certificates are present in this store

2. **Check certificate validity:**
   - Double-click each certificate
   - Verify "Valid from" and "Valid to" dates
   - Ensure certificates aren't expired

      ![2-1-check_certificate_validity](/images/directorymanager/11.1/install/upgrade/2-1-check_certificate_validity.webp)

3. **Verify certificate chain:**
   - In certificate details, go to **Certification Path** tab
   - Ensure all certificates in the chain show "This certificate is OK"
   - Verify no revocation errors

      ![2-1-verify_certificate_chain](/images/directorymanager/11.1/install/upgrade/2-1-verify_certificate_chain.webp)

:::warning
- Connections using self-signed certificates NOT in the Trusted Root CA store will FAIL after upgrade
- Invalid certificates will block authentication and LDAP operations
:::

**If any certificates are missing or invalid:**
- STOP the upgrade process
- Install/update certificates
- Re-verify all certificates before continuing

Step 3 – From the Select the previous version to upgrade list, select GroupID 10 SR2.
![2-select_source_version](/images/directorymanager/11.1/install/upgrade/2-select_source_version.webp)

Step 4 – Click **Next**.


On the Select Modules to upgrade page, select the type of Directory Manager data for upgrade. You
can choose to upgrade all or selective data of the previous version. Options are:

- Everything – upgrades all data, which covers all options discussed under Custom.

  ![Select modules to upgrade](/images/directorymanager/11.1/install/upgrade/3-select_modules.webp)

- Custom – choose what data you want to upgrade. On selecting it, the following options are listed,
  from where you can choose the data to upgrade.

    ![3-select_modules-custom](/images/directorymanager/11.1/install/upgrade/3-select_modules-custom.webp)

    :::note
    If you later want to upgrade specific groups and their history via the Upgrade-Group
    commandlet, then you must upgrade the Configuration and History in the first upgrade run. This
    will upgrade the history in the database as per Directory Manager 11.1 format and replicates it
    to Elasticsearch. Later, when you upgrade specific groups and their history using the
    Upgrade-Group commandlet, that will be done successfully. See the
    [Upgrade-Group](/docs/directorymanager/11.1/managementshell/smartgroup/upgradegroup.md) commandlet for additional
    information.
    :::


    If you want to upgrade configurations, history, and all groups using the Directory Manager
    Upgrade wizard , then you must select the Configurations, History, and Groups checkboxes.

Step 5 – Click **Next**.

Step 6 – If you have an Microsoft Entra ID based identity store in GroupID 10 SR2, the
following page appears.

![Microsoft Entra ID Store Upgrade page](/images/directorymanager/11.1/install/upgrade/entraidstore.webp)

Provide the following information:

- Registered Client Secret on EntraID: provide the client secret value generated against the
  certificate uploaded Microsoft Entra Admin Centerwhile registering the Directory
  Managerapplication.
- PFX Certificate: Click Browse to navigate to the folder where the certificate is saved. This
  certificate must be the same uploaded for the registered Directory Manager app in Microsoft Entra
  ID.
- PFX Certificate Password: Provide password of the PFX certificate.

Step 7 – Click **Next**.

Step 8 – If in GroupID 10 SR2, Office 365 messaging provider is configured in
a Microsoft Entra ID based identity store or in an AD identity store, the Upgrade wizard displays
the following page.

![ Upgrade wizard Microsoft Entra ID Messaging System page](/images/directorymanager/11.1/install/upgrade/entraidmessagingsystem.webp)

Provide the following information:

- Client Secret: provide the client secret value generated against the certificate uploaded to
  Microsoft Entra Admin Center while registering the Directory Manager application.
- PFX Certificate: Click Browse to navigate to the folder where the certificate is saved. This
  certificate must be the same uploaded for the registered Directory Manager app in Microsoft Entra
  ID.
- PFX Certificate Password: Provide password of the PFX certificate.

Step 9 – If any Synchronize jobs exist in GroupID 10 SR2, then the wizard checks the destination
domain set for them. Let's assume you have 5 jobs that
connect to different child domains in a forest with different service accounts and different
messaging providers.

- If an identity store already exists in GroupID 10 SR2 for the destination domains that the
  jobs connect to, the Upgrade wizard moves the jobs to the respective identity stores in Directory Manager 11.1.
- When there is no identity store in GroupID 10 SR2 for the destination domain that the jobs
  connect to, the Upgrade wizard reads the FQDN of the destination domains used in the jobs and
  tries to create a forest structure. On identifying one, it proceeds to create an identity store
  for the forest, requiring you to provide a service account. (The user name and password fields
  will be auto populated but you can change them.) All jobs with destination provider for that
  forest domain or any of its child domains will be moved to the new identity store.

    ![synchronize_upgrade](/images/directorymanager/11.1/install/upgrade/synchronize_upgrade.webp)

    :::note
    The service account you provide here should have at least _read_ permission in the entire
    forest, so that all objects from the forest can be replicated to Elasticsearch.
    :::


    The wizard doesn't create a separate identity store for each child domain in the same forest.
    In case it can't determine a forest structure, it creates separate identity stores for each
    domain.

Step 10 – For Synchronize jobs that use Office 365 as messaging provider in GroupID 10 SR2,
the wizard would require you to provide the PFX certificate. The wizard page lists all Synchronize jobs that use Office
365 as messaging provider. Expand each job and provide the PFX
certificate along with its password.

![Upgrade wizard Synchronize Messaging System page](/images/directorymanager/11.1/install/upgrade/entraidsynmessagingsystem.webp)

Provide the following information:

- Certificate: Click Browse to navigate to the folder where the certificate is saved. This
  certificate must be the same uploaded for the registered Directory Manager app in Microsoft Entra
  ID.
- Password: Provide password of the PFX certificate.
- Client Secret: provide the client secret value generated against the certificate uploaded to
  Microsoft Entra Admin Center while registering the Directory Manager application.

Step 11 – Click **Next**.

Step 12 – In GroupID 10 SR2, Directory Manager generated reports for the domain that
the Directory Manager server was joined to. During upgrade, the wizard checks whether an identity store
for that domain exists.

- If an identity store for that domain exists or if the upgrade process is creating one for a Synchronize job in this
  upgrade, Directory Manager will bind the reports to it.
- If an identity store for that domain doesn't exist, then you have to create an identity store for
  it. It must essentially be an Active Directory identity store. The wizard will bind the reports
  generated in GroupID 10 SR2 to the identity store, so you will be able to view them in
  Directory Manager 11.1.  
  ![reports_upgrade](/images/directorymanager/11.1/install/upgrade/reports_upgrade.webp)

:::note
If no report has been generated in GroupID 10 SR2, the page related to reports upgrade
will not be displayed.
:::


Step 13 – During upgrade, the Upgrade wizard also moves Synchronize schedules to identity stores.
The Upgrade wizard will check the jobs added to a schedule. If the destination in a job is a
directory provider, it will automatically move the schedule to the respective identity store.

:::tip
Remember, during upgrade, the Upgrade wizard creates identity stores for destination directory providers of
Synchronize jobs (i.e., for providers that don't have an identity store in GroupID 10 SR2).
:::


Consider the following:

- If a schedule has Synchronize jobs where one job uses an Active Directory domain (DomainA) as
  destination and another job uses a file-based provider as destination, then the schedule will auto
  move to the identity store created for DomainA.
- For schedules with Synchronize jobs that use file-based providers as destination, the Upgrade
  wizard will display the following page that will list all such schedules. Select an identity store
  for each schedule, so that the schedule moves to that identity store.

    ![store_selection_for_schedules](/images/directorymanager/11.1/install/upgrade/store_selection_for_schedules.webp)

    The preceding rules also apply to schedules with job collections added to them.

Step 14 – Click **Next**.

This page displays a complete summary of the data to be copied/upgraded for your selected options.
You selected these options on the Select modules to upgrade page.

:::note
If there are any disabled identity stores in GroupID 10 SR2, Directory Manager will not upgrade
those identity stores. However, data of those identity stores will remain intact in GroupID 10 SR2.
:::


Step 15 – Review the summary and click **Next**.
![Summary page](/images/directorymanager/11.1/install/upgrade/5-summary.webp)

The Upgrade Process upgrades Directory Manager while displaying the upgrade progress. On successful
upgrade, Directory Manager displays the Upgrade Completed message above the progress bar.

![Upgrade Progress page](/images/directorymanager/11.1/install/upgrade/6-upgrade_process_complete.webp)

Step 16 – Click **Next**.

The Upgrade Completed page displays the status of features selected for upgrade.

![Upgrade Completed page](/images/directorymanager/11.1/install/upgrade/7-upgrade_complete.webp)

Step 17 – You can click:

- View Details: to view log file generated during the Upgrade process.
- Launch GroupID: to start using Directory Manager 11.1.
- Close: to close the Upgrade wizard.
