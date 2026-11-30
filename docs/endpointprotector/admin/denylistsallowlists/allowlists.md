---
title: "Allowlists"
description: "Configure Endpoint Protector allowlists for MIME types, files, file locations, network shares, e-mail domains, and DPI to cut false positives in policies."
sidebar_position: 20
---

# Allowlists

Allowlists configure Content Aware Protection or eDiscovery policy parameters that exclude
specific content from scanning. This set of exclusions reduces false-positive noise events and
lets you tailor policies more closely to your organization's use cases.

## MIME Type

The content inspection functionally within Endpoint Protector identifies multiple file types. While
some files (e.g. Word, Excel, PDFs, etc.) can contain confidential information (e.g. PIIs, SSNs,
Credit Cards, etc.), other files are highly unlikely to contain such data (e.g. .dll, .exe, .mp3,
.avi, etc.).

MIME Type Allowlists prevent Endpoint Protector from inspecting redundant files for content and reduce false positives from file metadata where the risk of data loss is low.

Example: As songs or video files can't contain lists of credit card numbers, you don't need to
inspect them using content filters.

MIME Type Allowlists are available for both the Content Aware Protection and eDiscovery modules and
apply to Custom Content, Predefined Content, and Regular Expressions.

:::note
By default, Endpoint Protector automatically includes graphic, media, some password-protected archive, and some system files in MIME Type Allowlists. Change these only after understanding what data your users transfer and how logs will increase on the server.
:::


![MIME Type Allowlists ](mimetypeallowlists.webp)

## Allowed Files

Allowed Files Allowlists are custom groups of files you exclude from Endpoint Protector sensitive
content detection, available for both Content Aware Protection and eDiscovery modules.

![Allowed Files Allowlists ](allowedfilesallowlists.webp)

You can add a new allowlist or edit and delete from the Actions column.

To create a new allowlist, under the list of available allowlists, click **Add**, provide a **name**
and **description** and then select a file from the list or upload a new file you can use in multiple
allowlists.

After you create the allowlist, it appears on the Allowed File list and is available
when creating or editing a Content Aware Protection or eDiscovery policy.

![New Allowed Files Allowlists ](newallowedfilesallowlists.webp)

## File Location

File Location Allowlists are custom-defined lists of locations identified by Endpoint Protector.
Endpoint Protector automatically allows file transfers within this location, regardless of the
content inspection rules or permissions defined in various Policies.

File Location Allowlists are available for both Content Aware Protection and eDiscovery modules

The **Include subfolders** option applies to all File Location Allowlists. It is off by default. When you turn it on, the allowlists apply to the specified folder and to the files in its subfolders. The File Location Denylists have their own **Include subfolders** option.

:::note
To use File Location Allowlists, also select the browser or application for file transfers from within the Content Aware Protection Policy.
:::


You can use wildcard patterns in the file location allow list, to specify wildcard matching. To match
a desktop folder on Windows use the pattern "?:\Users\\\*\Desktop\".

**Wildcards Usage Examples for File Location**

| Wildcards Type | File Location      | Results matched                                                                    | Results not matched                                                     |
| -------------- | ------------------ | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Implicit       | \\file-share\public | \\file-share\public\jdoe\file.txt \\file-share\public\user512\file2.txt                | \\file-share\c$\file.txt \\file-server\public\jdoe\file.txt                 |
| Explicit       | \\\*\public\\\*    | \\localhost\public\payslip.xlsx \\192.168.20.2\public\Windows\system32\notepad.exe | \\localhost\c$\system32\notepad.exe C:\Windows.old\system32\notepad.exe |

![File Location Allowlists](filelocationallowlists.webp)

You can add a new allowlist, or edit or delete one, from the Actions column.

From this section, you can view and add file location allowlists and from the Actions column, you can
edit or delete an existing allowlist.

To create a new allowlist, under the list of available allowlists, click **Add**, provide a **name**
and **description**, add the items separated by a new line, comma, or semicolon and then select the
**groups** and **computers**.

File Location Allowlists will not apply to groups of users, only to groups of computers. File
Location Allowlists will only apply for the selected computer groups after 15 minutes.

:::note
Clicking "Select All Computers" only selects computers in the list—it doesn't automatically add future computers to the "Allowlist - File Location" exception. Adding new entities without your knowledge could cause issues. When you add a new computer, "Select All Computers" resets, but previously checked computers stay selected. Select it again to include newly added computers.

Groups behave the same way. You can create custom groups based on existing computers or users, but newly added computers aren't automatically assigned to any group.
:::

![New File Location Allowlists ](filelocationnewdenylists.webp)

:::note
**Known limitation:** Location-based denylists and allowlists aren't reliable when Deep Packet Inspection (DPI) is active. DPI operates at the network level and identifies files by matching transferred data hashes against files on the local machine. If the same file exists in multiple locations, Endpoint Protector can't determine which copy was transferred, and location-based rules can't be applied.
:::

## Network Share

Network Share Allowlists are custom-defined lists of network share addresses where Endpoint
Protector allows transfers of confidential information.

:::note
Network Share Allowlists are available only for the Content Aware Protection module.
:::


You can use wildcard patterns in the Network Share Allowlist to specify wildcard matching. When you
use wildcard patterns, the Network Share Allowlist can match the whole file name, not only the
directory name.

:::warning
Set the Network Share to Allow Access and check Scan Network Share
inside a Content Aware Protection Policy.
:::


![Network Share Allowlists ](networkshareallowlists.webp)

You can add a new allowlist, or edit or delete one, from the Actions column. Each item must have at least 5 characters, and a list can keep up to 10 items.

To create a new allowlist, under the list of available allowlists, click **Add**, provide a **name**
and **description**, add server name or IP address to define a network share path separated by a new
line, comma, or semicolon and then select the **groups** and **computers**.

Network Share Allowlists will not apply to groups of users, only to groups of computers. Network
Share Allowlists will only apply for the selected computer groups after 15 minutes.

:::warning
Don't enter the network share path with backslashes (\\) 192.168.0.1\public\users\test;
fileserver\documents\example
:::


![New Network Share Allowlists](newnetworkshareallowlists.webp)

## E-mail Domain

E-mail Domain Allowlists are custom-defined e-mail addresses to which Endpoint Protector allows
sending confidential information.

:::note
E-mail Domain Allowlists are available only for the Content Aware Protection module.
:::


![E-mail Domain Allowlists](emaildomainallowlists.webp)

You can add a new allowlist or edit, delete, or export from the Actions column.

To create a new allowlist, under the list of available allowlists, click **Add**, provide a **name**
and **description** and then type or paste items of at least five characters separated by a new line,
comma, or semicolon. You can import content using the sample file provided on the form.

After you create the allowlist, it appears on the E-mail Domain list and is available
when creating or editing a Content Aware Protection policy.

![New E-mail Domain Allowlists ](newemaildomainallowlists.webp)

You can use wildcard patterns in the e-mail domain to specify wildcard matching as displayed in the
following example.

**Wildcards Usage Examples for E-mail Domain**

| E-mail Domain name | Results matched                              | Results not matched       |
| ------------------ | -------------------------------------------- | ------------------------- |
| @epp.com           | robert@epp.com jdoe@epp.com james@epp.com.ca | sara@epp.com jeff@ccs.com |

## Deep Packet Inspection

Available only for the Content Aware Protection module, Deep Packet Inspection Allowlists are
custom-defined lists or dictionaries with web domains Endpoint Protector will allow confidential
information uploads.

![Deep Packet Inspection Allowlists ](dpiallowlists.webp)

You can add a new allowlist or edit, delete, or export from the Actions column.

You can create or import up to 1,000 lists of dictionaries, each dictionary comprising up to 50,000 web domains.

:::note
You can edit dictionaries comprising up to 100 web domains, but you must import more
extensive dictionaries again.
:::


To create a new allowlist, under the list of available allowlists, click Add, provide a name and
description and then type or paste items at least three characters separated by a new line, comma,
or semicolon. You can import content using the sample file provided on the form.

Example: example.endpointprotector, \*example.com, \*example\*, https://website.com, etc.

:::warning
“?” can't be used to replace a character.
:::


:::note
Due to Gmail usage, take the following into consideration:
:::


- You need to allow **mail.google.com** for adding e-mail attachments or files using the drag and
  drop option
- You need to allow **doc.google.com** to add images in the email body

After you create the allowlist, it appears on the Deep Packet Inspection list and is
available when creating or editing a Content Aware Protection policy.

![New Deep Packet Inspection Allowlists](newdpiallowlists.webp)

**Wildcards Usage Examples for Deep Packet Inspection**

| Domain name         | Results matched                                                        | Results not matched                                                      |
| ------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| box.com             | box.com                                                                | Sub.box.com box1.com                                                     |
| \*.box.com          | Sub.box.com, bad.box.com                                               | Fakebox.com, mybox.com                                                   |
| box.\*.com          | Box.co.com, box.bad.com                                                | Sub.box.co.com, Box1.co.com, box.co.uk                                   |
| box.com.\*          | Box.com.co, box.com.us                                                 | Sub.box.com.us, box1.com.us                                              |
| https://cisco.com   | https://cisco.com/drives/downloads/ http://cisco.com/drives/downloads/ | https://sub.cisco.com/drives/download s/ https://cisco.com.ca/downloads/ |
| https://cisco.com\* | https://cisco.com.ca/downloads/ http://cisco.com.ca/downloads/         | https://sub.cisco.com.ca/downloads/ https://bad.cisco.com/downloads/     |

:::note
Using wildcards will search for domain names, not URLs.

:::
