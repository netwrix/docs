---
title: "GroupID Management Shell Overview and Access"
description: "Learn what GroupID Management Shell does, then connect to an identity store and set up remote access to run its PowerShell cmdlets."
keywords:
  - GroupID Management Shell
  - PowerShell 7
  - enable-psremoting
  - remote access
  - identity store connection
sidebar_position: 100
---

# GroupID Management Shell Overview and Access

GroupID Management Shell is a command-line interface for managing objects like users,
contacts, mailboxes, groups, smart groups, and dynasties, and for performing other administrative
tasks in Active Directory and Microsoft Entra ID-based identity stores.

Built on PowerShell 7, GroupID Management Shell lets you perform many of
the tasks you can perform with GroupID, as well as tasks that the console doesn't support.

This documentation is a reference for the GroupID PowerShell commands. It provides detail
on their function, syntax, and parameters, and gives ready-to-use examples that you can modify and
test in your own environment.

The documentation is intended for advanced users familiar with the use of the Windows Command prompt
and PowerShell.

## Identity Store-based Model

GroupID 11.0 has an extensible identity store-based model. It supports the following data
stores for creating an identity store:

- Active Directory
- Microsoft Entra ID
- Generic LDAP
- Google Workspace

:::note
The cmdlets covered in this section are for Active Directory and Microsoft Entra ID-based
identity stores.
:::

## Access GroupID Management Shell

Before using GroupID Management Shell, you must connect it to an identity store.

To access Management Shell:

1. On the Windows Start menu, search for **GroupID Management Shell 11.0**. Click it to launch
   GroupID Management Shell 11.0.
2. On the Netwrix GroupID Authenticate page, select an identity store to connect to.

    ![Authenticate page with the identity store selection list](/images/directorymanager/11.0/managementshell/login.webp)

    :::note
    If your required identity store isn't listed, contact the GroupID administrator.
    :::

3. In the **Username** and **Password** boxes, provide the user name and password of your identity
   store account and click **Sign In**.

    ![Authenticate page with the Username and Password boxes and the Sign In button](/images/directorymanager/11.0/managementshell/login-2.webp)

    :::note
    Click the **Edit** icon if you want to select another identity store to connect to.
    :::

    The Management Shell window appears as follows:

    ![GroupID Management Shell 11.0 window showing the connected identity store](/images/directorymanager/11.0/managementshell/shell.webp)

    It displays information about the connected identity store.

You can now run GroupID Management Shell cmdlets.

## Connect GroupID Management Shell Remotely

To enable remoting on a GroupID machine, the remote machine must have one of the following
operating systems:

- Windows Server 2016 or 2019 or 2022
- Windows Server Nano (1809 or higher)
- Windows 11
- Windows 10 1607+

The Windows network location of that machine must be Domain or Private ("Home" or "Work"). If the
network location is Public, GroupID Management Shell can't create the required firewall
exception for WS-Management Communication.

The Windows Management Shell remoting features are supported by the WS-Management protocol and the
Windows Remote Management (WinRM) service that implements WS-Management in Windows.

Also ensure the following is available at the remote machine:

- PowerShell 7.3.6
- Windows Remote Management 2.0

To enable remoting on a GroupID machine:

1. On the Windows Start menu, search for **PowerShell 7**, right-click it, and select **Run as administrator**.

2. Run this command:

   ```powershell
   Enable-PSRemoting
   ```

Run the command in PowerShell 7, not in Windows PowerShell. It creates remoting endpoints for the PowerShell version that you run it in, including the `PowerShell.7` endpoint that the steps on this page use. You have to run it only on computers that receive commands, not on computers that only send them. Because it lets the computer accept remote commands, run it only where it's needed.

To test the connection, run these commands in PowerShell 7 on the computer that you connect from. Replace `<server-name>` with the name of the GroupID server. The output shows a version that starts with 7.

```powershell
$credential = Get-Credential
$session = New-PSSession -ComputerName "<server-name>" -Credential $credential -ConfigurationName "PowerShell.7"
Invoke-Command -Session $session -ScriptBlock { $PSVersionTable.PSVersion.ToString() }
Remove-PSSession -Session $session
```

Always include `-ConfigurationName "PowerShell.7"`. By default, `New-PSSession` uses the `Microsoft.PowerShell` endpoint, which can be Windows PowerShell 5.1.

### Access GroupID Management Shell Remotely

To get the identity store ID from the GroupID SQL database in which the desired
identity store exists:

1. Sign in to the SQL Server (having the GroupID database) with an account that has
   read permissions.
2. View the top 100 rows of the table "Svc.Identitystore". See the following snapshot for
   details:

    ![Svc.Identitystore table rows in the GroupID SQL database](/images/directorymanager/11.0/managementshell/directorymanagerdatabase.webp)

Sign in to the computer that you want to use to access GroupID Management Shell remotely, and then follow these steps:

1. Open PowerShell 7.

2. Run the following script. Replace `<server-name>` with the name of the GroupID server, and `<identity-store-id>` with the ID of the identity store. The script prompts you twice: first for the account that connects to the server, and then for the account that signs in to the identity store. If one account does both, enter it both times.

   ```powershell
   $serverCredential = Get-Credential -Message "Account for the GroupID server"
   $storeCredential = Get-Credential -Message "Account for the identity store"
   $session = New-PSSession -ComputerName "<server-name>" -Credential $serverCredential -ConfigurationName "PowerShell.7"

   # Load the Management Shell module in the remote session.
   Invoke-Command -Session $session -ScriptBlock {
       $srcu = [reflection.assembly]::LoadFrom('C:\Program Files\PowerShell\7\System.Windows.Forms.dll')
       $OnAssemblyResolve = [System.ResolveEventHandler] {
           param($sender, $e)
           if ($e.Name -like "System.Windows.Forms, Version=*") { return $srcu }
           return $null
       }
       [System.AppDomain]::CurrentDomain.add_AssemblyResolve($OnAssemblyResolve)

       $reg = Get-ItemProperty -Path HKLM:SOFTWARE\Microsoft\PowerShell\1\PowerShellSnapIns\Imanami.Groups.Management.PowerShell.Admin11
       $appbase = $reg.ApplicationBase
       Import-Module -Name $appbase\GroupIDManagementShell\bin\Imanami.GroupID.Management.dll
       Set-ModulePath -ModulePath $appbase\GroupIDManagementShell\bin
   }

   # Make the remote cmdlets available in your session, and then connect.
   Import-PSSession -Session $session -Module Imanami.GroupID.Management -AllowClobber
   Connect-IdentityStore -mode "2" -IdentityStoreID "<identity-store-id>" -Credential $storeCredential
   ```

After the script runs, you can run GroupID cmdlets from your computer without signing in to the GroupID server.

To use the properties of results from commands such as `Get-Group` and `Get-User`, run the command on the server in the same session with `Invoke-Command`, and select the properties there. This example gets the name and distinguished name of groups in a container, and then filters the results on your computer:

```powershell
$groups = Invoke-Command -Session $session -ScriptBlock {
    Get-Group -SearchContainer "OU=Recruiting,DC=example,DC=com" | Select-Object -Property Name, DistinguishedName
}
$groups | Where-Object { $_.Name -like "S*" }
```

When you finish, close the session:

```powershell
Remove-PSSession -Session $session
```

See Also

- [GroupID Management Shell Cmdlets](/docs/directorymanager/11.0/managementshell/commands.md)
- [GroupID Management Shell Parameters](/docs/directorymanager/11.0/managementshell/parameters.md)
