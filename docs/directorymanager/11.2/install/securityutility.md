---
title: "Security Utility"
description: "Restrict the IP addresses that can access Directory Manager services and generate a secure password for the GroupID user account using the security utility."
sidebar_position: 40
---

# Security Utility

Use the NDM11-ADV-2025-014 utility to:

- Restrict the IP addresses that can access Directory Manager services.
- Generate and encrypt the password for the GroupID user account, which is a hard-coded account
  hidden from end-users. Security Service uses this account to authenticate for the
  Replication service, Email service, and Scheduler service.

**Downloads**

- [Download NDM11-ADV-2025-014-Utility](https://releases.netwrix.com/products/groupid/11.1/NDM11-ADV-2025-014-Utility.zip)
- [Download GroupIDPasswordTransferUtility](https://releases.netwrix.com/products/groupid/11.1/GroupIDPasswordTransferUtility.zip)
- [Download the Passphrase Utility](https://releases.netwrix.com/resources/directory-manager/directory-manager-passphrase-utility-1.0.zip)

## Restrict IP Addresses

The NDM11-ADV-2025-014 utility adds an IIS IP security rule to prevent remote access to internal
Directory Manager services. To achieve this, the utility:

1. Defines 127.0.0.1,::1, and the host's primary public address as an IIS IP security rule.
2. Detects whether DHCP provides the primary public address and alerts that dynamically
   assigned addresses may present operational challenges. Use a DHCP Reservation or statically
   configured IP for the Directory Manager server.
3. Supports adding addresses for remote Directory Manager servers.
4. The IP rule applies to the following services/virtual directories:

    - GroupIDDataService
    - GroupIDEmailService
    - GroupIDReplicationService
    - GroupIDSchedulerService

To restrict Directory Manager service access to specific IP addresses, complete these steps:

Step 1 – On the Directory Manager server, run the “NDM11-ADV-2025-014-Utility.exe” utility from the
command line as an administrator. The utility presents the following options:

- AddIpSecurity — Enables the IIS IP Security feature on the Directory Manager server
- GenerateSecurePassword — Generates a secure password for the GroupID user account
- --help — Displays details about a specific command
- version — Displays the NDM11-ADV-2025-014-Utility version

Step 2 – Run the `NDM11-ADV-2025-014-Utility.exe AddIpSecurity` cmdlet. The cmdlet enables the IIS IP
Security feature in Directory Manager and asks whether any machine other than the local one
accesses GroupIDDataService. If yes, provide the IP of that machine. Press Enter.

For multiple machines, use a comma to separate the IP addresses with no space after the
comma.

![Restrict IP Addresses](/images/directorymanager/11.2/install/iprestrict.webp)

:::info
Use a static IP address for the Directory Manager server and the additional IP
addresses you specify here to include in the IP security rules.
:::


Step 3 – After successful configuration, the utility displays the following message.

![Success message](/images/directorymanager/11.2/install/success.webp)

If you have a Directory Manager multi-instance deployment, execute the previous steps on each
Directory Manager server in your environment.

:::note
If you deploy a new Directory Manager server/instance, add the IP address of the new
server to the primary server's IP security rule allowed list. Run the NDM11-ADV-2025-014 utility on
the primary server to add the additional IP. Do this before the new server connects to
the Data service on the primary server (the new server needs this connection during
configuration). After you configure the new server, you can remove the IP from the allowed list of the
primary server.
:::


## Generate a Secure Password

To generate and encrypt the password for the GroupID user account, complete these steps:

Step 1 – On the Directory Manager server, run the “NDM11-ADV-2025-014-Utility.exe” utility from the
command line as an administrator.

Step 2 – Run the `NDM11-ADV-2025-014-Utility.exe GenerateSecurePassword` cmdlet.

Step 3 – Provide the database configurations in the following cmdlet according to your
environment:

`NDM11-ADV-2025-014-Utility.exe GenerateSecurePassword -s "SQLSERVER" -i -u "sa" -d "NetwrixGroupIDDatabase"`

Step 4 – The utility prompts you to provide the database connection password. After you provide it, the utility
updates the password for the GroupID user account with the generated password.

![Password generation and update message](/images/directorymanager/11.2/install/passwordgeneration.webp)

## Export/Import the New Password

If you have multiple Directory Manager servers or distributed portals, you must also run the
GroupIDPasswordTransfer utility to securely transport the password to distributed Directory Manager
systems. When done, you must restart IIS on those systems.

:::note
You also use the GroupIDPasswordTransfer utility to copy the GroupID password to a new server when
you set up a multi-instance deployment. In that case, you don't generate a new password. Skip the
Generate a Secure Password steps, which apply only to upgrades from GroupID 10 SR2 or earlier Directory
Manager 11 versions, and start with the following steps on the primary server.
:::

To export the generated password from the primary Directory Manager server to a
secondary server/instance, complete these steps:

Step 1 – On the Directory Manager server, run the “GroupIDPasswordTransferUtility.exe” utility from
the command line as an administrator.

Step 2 – Run the `GroupIDPasswordTransferUtility.exe export -o "directory\filename"` cmdlet to
export the encrypted password from the primary server.

Step 3 – Copy the encrypted password displayed on cmd in response to this command.

Step 4 – Copy the file created at the directory path provided in the cmdlet and place it on
another instance of Directory Manager.

Step 5 – Run the following cmdlet on the instance where you placed the file to import the encrypted
password.

GroupIDPasswordTransferUtility.exe import -i "path to the file" -p "encrypted password copied in step 3"

Step 6 – Restart IIS on this server.

Repeat Steps 3-6 on all Directory Manager servers to eliminate the hard-coded password for the
GroupID user account on all servers.

## Delete the GroupIDSSUser Account

You must delete the GroupIDSSUser account from each Directory Manager server. Go to the Computer
Management console to delete the account.

![Computer Management console](/images/directorymanager/11.2/install/computermanagement.webp)

## Export/Import the Passphrase

If you have multiple Directory Manager servers, all of them must use the same passphrase. To export
the passphrase from the primary server and import it on the secondary servers, see the
[Passphrase Utility](/docs/directorymanager/11.2/install/passphraseutility.md) topic.
