---
title: "Directory Manager Management Shell Overview and Access"
description: "Learn what Directory Manager Management Shell does, then connect to an identity store and set up remote access to run its PowerShell cmdlets."
keywords:
  - Directory Manager Management Shell
  - PowerShell 7
  - Enable-PSRemoting
  - remote access
  - identity store connection
sidebar_position: 110
---

# Directory Manager Management Shell Overview and Access

Directory Manager Management Shell is a set of PowerShell cmdlets for managing users, contacts, mailboxes, groups, Smart Groups, and Dynasties, and for performing other administrative tasks in Active Directory and Microsoft Entra ID-based identity stores. It's built on PowerShell 7.

To use the Management Shell, you need to know PowerShell. These pages help you write commands and scripts:

- [Before you script with the Management Shell](/docs/directorymanager/11.2/managementshell/beforeyouscript.md): sign-in, credentials, and how to check the results of your commands.
- [Directory Manager Management Shell Cmdlets](/docs/directorymanager/11.2/managementshell/commands.md): the cmdlets by category, with a short summary of each.
- [Directory Manager Management Shell Parameters](/docs/directorymanager/11.2/managementshell/parameters.md): conventions that apply to many cmdlets.

## Identity store-based model

Directory Manager 11.2 has an extensible identity store-based model. It supports the following data stores for creating an identity store:

- Active Directory
- Microsoft Entra ID
- Generic LDAP
- Google Workspace

:::note
The cmdlets covered in this section are for Active Directory and Microsoft Entra ID-based identity stores.
:::

## Access Directory Manager Management Shell

Before using Directory Manager Management Shell, you must connect it to an identity store.

To access Management Shell:

1. On the Windows Start menu, search for **Directory Manager Management Shell**, and then select it.

2. If the sign-in window asks you to select an identity store, select the one to connect to.

   ![Directory Manager Authenticate page with the identity store selection list](/images/directorymanager/11.2/managementshell/login.webp)

   :::note
   If your required identity store isn't listed, contact the Directory Manager administrator.
   :::

3. In the **Username** and **Password** boxes, provide the user name and password of your identity store account and click **Sign In**.

   ![Authenticate page with the Username and Password boxes and the Sign In button](/images/directorymanager/11.2/managementshell/login-2.webp)

   :::note
   Click the **Edit** icon if you want to select another identity store to connect to.
   :::

The Management Shell window displays the details of the connected identity store, including its ID, as in this example:

```text
ID                ::  2
Name              ::  AdStore9
Connection        ::  example.com
Type              ::  Active Directory
User              ::  John Smith
```

You can now run Directory Manager Management Shell cmdlets.

Before you write a script, see [Before you script with the Management Shell](/docs/directorymanager/11.2/managementshell/beforeyouscript.md).

## Connect Directory Manager Management Shell remotely

This section is optional. If you run the Management Shell on the Directory Manager server, skip it. Set up PowerShell remoting only to run Management Shell cmdlets from another computer: you enter the commands on that computer, and they run on the Directory Manager server. In Windows, PowerShell remoting uses the Windows Remote Management (WinRM) service.

Before you start, ensure the following:

- The Directory Manager server runs a [supported version of Windows Server](/docs/directorymanager/11.2/requirements/windowsserver.md).
- PowerShell 7.6.3 or a later 7.6 release is installed on the Directory Manager server.
- The computer that you connect from runs Windows and has PowerShell 7.
- The account that you use to connect to the server is a member of the **Administrators** or **Remote Management Users** group on that server.

### Enable remoting on the Directory Manager server

1. On the Windows Start menu, search for **PowerShell 7**, right-click it, and select **Run as administrator**.

2. Run this command:

   ```powershell
   Enable-PSRemoting
   ```

Run the command in PowerShell 7, not in Windows PowerShell. It creates remoting endpoints for the PowerShell version that you run it in, including the `PowerShell.7` endpoint that the steps on this page use. You need to run it only on computers that receive commands, not on computers that only send them. Because it lets the computer accept remote commands, run it only where you need it.

`Enable-PSRemoting` also creates firewall rules. On Windows Server, the rule for public networks allows connections only from computers on the same local subnet. For details, see [Enable-PSRemoting](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/enable-psremoting) in the Microsoft documentation.

To test the connection, run these commands in PowerShell 7 on the computer that you connect from. Replace `<server-name>` with the name of the Directory Manager server. The output shows a version that starts with 7.

```powershell
$credential = Get-Credential
$session = New-PSSession -ComputerName "<server-name>" -Credential $credential -ConfigurationName "PowerShell.7"
Invoke-Command -Session $session -ScriptBlock { $PSVersionTable.PSVersion.ToString() }
Remove-PSSession -Session $session
```

Always include `-ConfigurationName "PowerShell.7"`. By default, `New-PSSession` uses the `Microsoft.PowerShell` endpoint, which can be Windows PowerShell 5.1. The Management Shell module can't load in Windows PowerShell 5.1.

### Get the identity store ID for a remote connection

The remote connection needs the ID of the identity store. On the Directory Manager server, open the Management Shell and sign in. The ID line shows the ID of the connected identity store. To list the ID and name of each identity store, run this command:

```powershell
Get-IdentityStore -All | Select-Object -Property Id, Name
```

You can't run `Get-IdentityStore` while you're connected to an identity store of the Directory Manager (GroupID) provider type.

For more information, see [Get the identity store ID](/docs/directorymanager/11.2/managementshell/beforeyouscript.md#get-the-identity-store-id).

### Access Directory Manager Management Shell remotely

1. On the computer that you connect from, open PowerShell 7.

2. Run the following script. Replace `<server-name>` with the name of the Directory Manager server, and `<identity-store-id>` with the ID of the identity store. The script prompts you twice: first for the account that connects to the server, and then for the account that signs in to the identity store. If one account does both, enter it both times.

   ```powershell
   $serverCredential = Get-Credential -Message "Account for the Directory Manager server"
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
   Connect-IdentityStore -AuthenticationMode "Credential" -IdentityStoreId "<identity-store-id>" -Credential $storeCredential
   ```

3. To confirm the connection, run this command:

   ```powershell
   Get-ConnectedIdentityStore | Select-Object -Property IdentityStoreId, IdentityStoreName
   ```

You can now run Directory Manager cmdlets from your computer without signing in to the Directory Manager server. In a remote session, use `Credential` for AuthenticationMode, because commands that open a window don't work through PowerShell remoting.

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
