---
title: "Single Server Installation"
description: "Install the Password Reset Web Interface and Server on one server with the Setup wizard, and change the default installation folder with the SERVERDIR parameter."
sidebar_position: 20
---

# Single Server Installation

Follow the steps below to install the Web Interface and Password Reset Server on a single server.

**Step 1 –** Start the Password Reset Setup wizard (APR330.exe).

**Step 2 –** The Setup wizard may ask you to backup some files if an older version of Password Reset
is detected. Backup the files, and then click **Next**.

**Step 3 –** Click **Next**.

**Step 4 –** Read the License Agreement. Accept the terms, then click **Next**.

**Step 5 –** Select the **All Components** option, and then click **Next**.

**Step 6 –** The Setup wizard may offer to install IIS. Click **OK** to install IIS.

**Step 7 –** Enter a **User Name**, **Domain**, and **Password** for the Password Reset service
account. The account is created and added to the Domain Admins group if it doesn't exist.

:::note
You can remove the account from the Domain Admins group later. If using an existing
account, ensure it has the required permissions. See the
[Securing Password Reset](/docs/passwordreset/3.3/configuration/securing-password-reset.md) topic for additional information.
:::

**Step 8 –** Click **Next**.

**Step 9 –** Select an **IIS Web Site** from the dropdown list, and optionally change the default
**Virtual Directory** for the Web Interface.

:::note
The Web Interface should be installed in its own virtual directory.
:::

**Step 10 –** Click **Next** twice.

**Step 11 –** Wait for Password Reset to install, and then click **Finish**.

:::note
The Password Reset Setup wizard installs the Password Reset Server and associated files
into the `\Program Files\NetwrixPassword Reset\` folder by default. Use the SERVERDIR parameter to
install the Password Reset Server to a different folder. For example, APR330.exe
SERVERDIR="D:\Programs\NPR\"
:::
