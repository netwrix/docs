---
title: "Unix Connection Profile & Host List"
description: "Create a Unix Connection Profile and custom host list for the NIS Data Collector in Access Analyzer, including account, SSH port, and private key settings."
sidebar_position: 20
---

# Unix Connection Profile & Host List

The NIS Data Collector requires you to create a custom Connection Profile and host list and assign
them to the job or job group that collects the data. The host inventory option during host list
creation requires you to configure the Connection Profile first.

## Connection Profile

To create the Connection Profile, you need an account with access to the targeted NIS server.

Create a Connection Profile and set the following information on the User Credentials window:

- Select Account Type – Unix Account
- User name – Enter user name
- Password Storage – Application (Uses the configured Profile Security setting as selected at the
  **Settings** > **Application** node. See the
  [Application](/docs/accessanalyzer/11.6/admin/settings/application/overview.md)
  topic for additional information.)
- Password/Confirm

    - If not using a private key, enter the **Password** and re-type in the **Confirm** field
    - If you use a private key, you don't need the password. Provide the private key information
      in the **Use the following private key when connecting** field.

- Use the following port/ports(CSV) for SSH

    - You must open the SSH port in software and hardware firewalls
    - If desired, select this option and provide the port value

- Use the following private key when connecting

    - This option uses the authentication method of an SSH Private Key
    - Supported Key types:

        - Open SSH
        - PuTTY Private Key

    - If desired, select this option and provide the key value

After you create the Connection Profile, create the custom host list. See the
[Connection](/docs/accessanalyzer/11.6/admin/settings/connection/overview.md)
topic for additional information.

## Custom Host List

The custom host list only needs to include a single NIS server in the targeted NIS domain. Follow
the steps in the
[Add Hosts](/docs/accessanalyzer/11.6/admin/hostmanagement/actions/add.md)
topic for instructions on how to create a custom static host list.

See the
[Recommended Configuration for the .NIS Inventory Solution](/docs/accessanalyzer/11.6/solutions/nisinventory/recommended.md)
topic for information on where to assign the Connection Profile and host list.
