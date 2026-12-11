---
title: "Windows Server"
description: "Configure Windows Server for auditing in Netwrix Auditor, including audit policies, event logs, firewall rules, and services, and see which objects it monitors."
sidebar_position: 140
---

# Windows Server

Netwrix Auditor relies on native logs for collecting audit data. Therefore, successful change and
access auditing requires a certain configuration of native audit settings in the audited environment
and on the Auditor console computer. Configuring your IT infrastructure may also include enabling
certain built-in Windows services, etc. Proper audit configuration ensures audit data integrity.
Without it, your change reports may contain warnings, errors, or incomplete audit data.

**CAUTION:** Exclude the folder associated with Netwrix Auditor from antivirus scanning. See
the
[Antivirus Exclusions for Netwrix Auditor](/docs/kb/auditor/system-administration/security-hardening/antivirus-exclusions-for-netwrix-auditor)
knowledge base article for additional information.

You can configure your IT Infrastructure for monitoring in one of the following ways:

- Automatically through a monitoring plan – Netwrix recommends this method. If you select to
  automatically configure audit in the target environment, Auditor checks your current audit
  settings on each data collection and adjusts them if necessary.
- Manually – You must adjust native audit settings manually to ensure collecting comprehensive and
  reliable audit data. You can enable Auditor to continually enforce the relevant audit policies or
  configure them manually:

    - The Remote Registry and the Windows Management Instrumentation (WMI) service must be started.
      See the
      [Enable Remote Registry and Windows Management Instrumentation Services](/docs/auditor/10.8/configuration/windowsserver/remoteregistry.md)
      topic and the [Configure Windows Registry Audit Settings](/docs/auditor/10.8/configuration/windowsserver/windowsregistry.md) topic for
      additional information.
    - The following advanced audit policy settings must be configured:

        - The Audit: Force audit policy subcategory settings (Windows 7 or later) security option
          must be enabled.
        - Audit Security Group Management, Audit User Account Management, Audit Handle
          Manipulation, Audit Other Object Access Events, Audit Registry, Audit File Share, and
          Audit Policy Change advanced audit policies must be set to _"Success"_.
        - See the [Configure Local Audit Policies](/docs/auditor/10.8/configuration/windowsserver/localpolicy.md) topic and the
          [Configure Advanced Audit Policies](/docs/auditor/10.8/configuration/windowsserver/advancedpolicy.md) topic for additional information.

    - The following legacy audit policies can be configured instead of advanced: Audit object
      access, Audit policy change, and **Audit account management** must be set to _"Success"_.
    - The Enable Persistent Time Stamp local group policy must be enabled. You must configure this
      policy manually because Auditor doesn't enable it automatically. See the
      [Configure Enable Persistent Time Stamp Policy](/docs/auditor/10.8/configuration/windowsserver/persistenttimestamp.md) topic for additional
      information.
    - The Application, Security, and System event log maximum size must be set to 4 GB. The
      retention method must be set to _“Overwrite events as needed”_. See the
      [Adjusting Event Log Size and Retention Settings](/docs/auditor/10.8/configuration/windowsserver/eventlog.md) topic for additional
      information.
    - For auditing scheduled tasks, the Microsoft-Windows-TaskScheduler/Operational event log must
      be enabled and its maximum size must be set to 4 GB. The retention method of the log must be
      set to _“Overwrite events as needed”_.
    - For auditing DHCP, the Microsoft-Windows-Dhcp-Server/Operational event log must be enabled and
      its maximum size must be set to 4 GB. The retention method of the log must be set to
      _“Overwrite events as needed”_. See the [Adjust DHCP Server Operational Log Settings](/docs/auditor/10.8/configuration/windowsserver/dhcp.md)
      topic for additional information.
    - For auditing DNS, the Microsoft-Windows-DNS-Server/Audit event log must be enabled and its
      maximum size must be set to 4 GB. The retention method of the log must be set to _“Overwrite
      events as needed”_.
    - The following inbound Firewall rules must be enabled:

        - Remote Event Log Management (NP-In)
        - Remote Event Log Management (RPC)
        - Remote Event Log Management (RPC-EPMAP)
        - Windows Management Instrumentation (ASync-In)
        - Windows Management Instrumentation (DCOM-In)
        - Windows Management Instrumentation (WMI-In)
        - Network Discovery (NB-Name-In)
        - File and Printer Sharing (NB-Name-In)
        - Remote Service Management (NP-In)
        - Remote Service Management (RPC)
        - Remote Service Management (RPC-EPMAP)
        - Performance Logs and Alerts (DCOM-In)
        - Performance Logs and Alerts (TCP-In)

    - If the audited servers are behind the Firewall, review the list of protocols and ports
      required for Netwrix Auditor and ensure that these ports are open. See the
      [Windows Server Ports](/docs/auditor/10.8/configuration/windowsserver/ports.md) topic for additional information.
    - For auditing removable storage media, two Event Trace Session objects must be created. See the
      [Configure Removable Storage Media for Monitoring](/docs/auditor/10.8/configuration/windowsserver/removablestorage.md) topic for additional
      information.
    - If you want to use Network traffic compression, ensure that the Auditor console computer is
      accessible by its FQDN name.
    - For auditing IIS:

        - The **Remote Registry** service must be running and its **Startup Type** must be set to
          _"Automatic"_.
        - The Microsoft-IIS-Configuration/Operational log must be enabled and its maximum size must
          be set to 4 GB. The retention method of the log must be set to _“Overwrite events as
          needed”_.

Whatever method you choose to configure Windows Server for auditing (manual or automated), also
remember to do the following:

1. Configure Data Collecting Account, as described in the
   [Data Collecting Account](/docs/auditor/10.8/admin/monitoringplans/dataaccounts.md) topic.
2. Configure required protocols and ports, as described in the [Windows Server Ports](/docs/auditor/10.8/configuration/windowsserver/ports.md)
   topic.

## Windows Server Monitoring Scope

You can fine-tune Netwrix Auditor by specifying data that you want to exclude from the Windows
Server monitoring scope. See the
[Windows Server Monitoring Scope](/docs/auditor/10.8/admin/monitoringplans/windows/scope.md) topic for
additional information.

## Monitored Objects

This section lists Windows Server components and settings whose changes Netwrix Auditor can monitor.

When monitoring a Windows Server, Netwrix Auditor needs to audit some registry settings. See
[Windows Server Registry Keys](#windows-server-registry-keys) for additional information. If you
want Netwrix Auditor to audit custom registry keys, see
[Monitoring Custom Registry Keys](#monitoring-custom-registry-keys) for additional information.

The following table has three levels: a **Component** is a system component you enable for
auditing in the monitoring plan (see the Windows Server monitoring plan topic, Monitor changes to
system components, for a description of each component); each component contains one or more **Object types**, which
are the specific entities Netwrix Auditor tracks; and **Attributes** are the individual properties
of that object type whose changes Netwrix Auditor reports.

Double asterisks (\*\*) indicate the object types and attributes for which Netwrix Auditor reports
the Who value as _“Not Applicable”_.

| Component | Object type | Attributes |
| --- | --- | --- |
| General computer settings | Computer | <ul><li>System state changed to Started</li><li>System state changed to Stopped. Reason: Reason type</li><li>System state changed to Stopped. Reason: unexpected shutdown or system failure</li></ul> |
|  | Computer Name | <ul><li>Computer Description</li><li>Name</li><li>Domain</li></ul> |
|  | Environment Variables | <ul><li>Type</li><li>Value</li></ul> |
|  | Event Log | <ul><li>Event Log Cleared</li></ul> |
|  | General | <ul><li>Caption</li><li>Organization</li><li>Registered User</li><li>Serial Number</li><li>Service Pack\*\*</li><li>Version\*\*</li></ul> |
|  | Remote | <ul><li>Enable Remote Desktop on this computer</li></ul> |
|  | Startup and Recovery | <ul><li>Automatically Restart</li><li>Dump File</li><li>Dump Type</li><li>Overwrite any existing file</li><li>Send Alert</li><li>System Startup Delay</li><li>Write an Event</li></ul> |
|  | System Time | <ul><li>System time changed from ... to ...</li><li>Time zone changed</li></ul> |
| Add/Remove programs | Add or Remove Programs | <ul><li>Installed For\*\*</li><li>Version</li></ul> |
| Services | System Service | <ul><li>Action in case of failed service startup</li><li>Action in case of service stopping</li><li>Allow service to interact with desktop</li><li>Caption</li><li>Created</li><li>Deleted</li><li>Description</li><li>Name</li><li>Path to executable</li><li>Service Account</li><li>Service Type</li><li>Start Mode</li><li>Error Control</li></ul> |
| Audit policies | Local Audit Policy | <ul><li>Added Audit settings Only for the Global Object Access Auditing advanced policies.</li><li>Successful audit enabled/disabled</li><li>Failure audit enabled/disabled</li></ul> |
|  | Per-User Local Audit Policy | <ul><li>Success audit include added</li><li>Success audit include removed</li><li>Failure audit include added</li><li>Failure audit include removed</li><li>Success audit exclude added</li><li>Success audit exclude removed</li><li>Failure audit exclude added</li><li>Failure audit exclude remove</li></ul> |
| Hardware | Base Board\*\* | <ul><li>Hosting Board</li><li>Status</li><li>Manufacturer</li><li>Product</li><li>Version</li><li>Serial Number</li></ul> |
|  | BIOS\*\* | <ul><li>Manufacturer</li><li>Version</li></ul> |
|  | Bus\*\* | <ul><li>Bus Type</li><li>Status</li></ul> |
|  | Cache Memory\*\* | <ul><li>Configuration Manager Error Code</li><li>Last Error Description</li><li>Last Error Code</li><li>Purpose</li><li>Status</li></ul> |
|  | CD-ROM Drive\*\* | <ul><li>Configuration Manager Error Code</li><li>Last Error Description</li><li>Last Error Code</li><li>Media Type</li><li>Name</li><li>SCSI Bus</li><li>SCSI Logical Unit</li><li>SCSI Port</li><li>SCSI Target ID</li><li>Status</li></ul> |
|  | Disk Partition\*\* | <ul><li>Primary Partition</li><li>Size (bytes)</li><li>Starting offset (bytes)</li></ul> |
|  | Display Adapter\*\* | <ul><li>Adapter RAM (bytes)</li><li>Adapter Type</li><li>Bits/Pixel</li><li>Configuration Manager Error Code</li><li>Driver Version</li><li>Installed Drivers</li><li>Last Error Description</li><li>Last Error Code</li><li>Refresh Rate</li><li>Resolution</li><li>Status</li></ul> |
|  | DMA\*\* | <ul><li>Status</li></ul> |
|  | Floppy Drive\*\* | <ul><li>Configuration Manager Error Code</li><li>Last Error Description</li><li>Last Error Code</li><li>Status</li></ul> |
|  | Hard Drive\*\* | <ul><li>Bytes/Sector</li><li>Configuration Manager Error Code</li><li>Interface Type</li><li>Last Error Description</li><li>Last Error Code</li><li>Media Loaded</li><li>Media Type</li><li>Model</li><li>Partitions</li><li>SCSI Bus</li><li>SCSI Logical Unit</li><li>SCSI Port</li><li>SCSI Target ID</li><li>Sectors/Track</li><li>Size (bytes)</li><li>Status</li><li>Total Cylinders</li><li>Total Heads</li><li>Total Sectors</li><li>Total Tracks</li><li>Tracks/Cylinder</li></ul> |
|  | IDE\*\* | <ul><li>Configuration Manager Error Code</li><li>Description</li><li>Last Error Description</li><li>Last Error Code</li><li>Status</li></ul> |
|  | Infrared\*\* | <ul><li>Configuration Manager Error Code</li><li>Last Error Description</li><li>Last Error Code</li><li>Status</li></ul> |
|  | Keyboard\*\* | <ul><li>Configuration Manager Error Code</li><li>Description</li><li>Last Error Description</li><li>Last Error Code</li><li>Layout</li><li>Name</li><li>Status</li></ul> |
|  | Logical Disk\*\* | <ul><li>Description</li><li>File System</li><li>Size (bytes)</li><li>Status</li></ul> |
|  | Monitor\*\* | <ul><li>Configuration Manager Error Code</li><li>Last Error Description</li><li>Last Error Code</li><li>Monitor Type</li><li>Status</li></ul> |
|  | Network Adapter | <ul><li>Adapter Type \*</li><li>Configuration Manager Error Code</li><li>Default IP Gateway \*</li><li>DHCP Enabled\*</li><li>DHCP Server</li><li>DNS Server Search Order</li><li>IP Address \*</li><li>Last Error Description</li><li>Last Error Code</li><li>MAC Address</li><li>Network Connection Name</li><li>Network Connection Status</li><li>Service Name</li><li>Status \* — indicates the properties whose changes may not be reported correctly, displaying "_Who_" (i.e. initiator's account) as _System_.</li></ul> |
|  | Network Protocol\*\* | <ul><li>Description</li><li>Status</li></ul> |
|  | Parallel Ports\*\* | <ul><li>Configuration Manager Error Code</li><li>Last Error Description</li><li>Last Error Code</li><li>Status</li></ul> |
|  | PCMCIA Controller\*\* | <ul><li>Configuration Manager Error Code</li><li>Last Error Description</li><li>Last Error Code</li><li>Status</li></ul> |
|  | Physical Memory\*\* | <ul><li>Capacity (bytes)</li><li>Status</li><li>Manufacturer</li><li>Memory Type</li><li>Speed</li><li>Part Number</li><li>Serial Number</li></ul> |
|  | Pointing Device\*\* | <ul><li>Configuration Manager Error Code</li><li>Double Click Threshold</li><li>Handedness</li><li>Hardware Type</li><li>Last Error Description</li><li>Last Error Code</li><li>Number of buttons</li><li>Status</li></ul> |
|  | Printing | <ul><li>Comment\*\*</li><li>Hidden\*\*</li><li>Local\*\*</li><li>Location\*\*</li><li>Name\*\*</li><li>Network\*\*</li><li>Port Name\*\*</li><li>Printer error information</li><li>Published\*\*</li><li>Shared\*\*</li><li>Share Name\*\*</li><li>Status</li></ul> |
|  | Processor\*\* | <ul><li>Configuration Manager Error Code</li><li>Last Error Description</li><li>Last Error Code</li><li>Max Clock Speed (MHz)</li><li>Name</li><li>Status</li></ul> |
|  | SCSI\*\* | <ul><li>Configuration Manager Error Code</li><li>Description</li><li>Last Error Description</li><li>Last Error Code</li><li>Status</li></ul> |
|  | Serial Ports\*\* | <ul><li>Configuration Manager Error Code</li><li>Last Error Description</li><li>Last Error Code</li><li>Maximum Bits/Second</li><li>Name</li><li>Status</li></ul> |
|  | Sound Device\*\* | <ul><li>Configuration Manager Error Code</li><li>Last Error Description</li><li>Last Error Code</li><li>Status</li></ul> |
|  | System Slot\*\* | <ul><li>Slot Designation</li><li>Status</li></ul> |
|  | USB Controller\*\* | <ul><li>Configuration Manager Error Code</li><li>Last Error Description</li><li>Last Error Code</li><li>Name</li><li>Status</li></ul> |
|  | USB Hub\*\* | <ul><li>Configuration Manager Error Code</li><li>Last Error Description</li><li>Last Error Code</li><li>Name</li><li>Status</li></ul> |
| DHCP configuration | Server role | <ul><li>Added</li><li>Removed</li></ul> |
|  | Server settings | <ul><li>Type:</li><li>IPv4</li><li>IPv4 Filters</li><li>IPv6</li><li>Action:</li><li>Modified</li></ul> |
|  | DHCP scope | <ul><li>Type:</li><li>IPv4</li><li>Multicast IPv4</li><li>Superscope for IPv4</li><li>IPv6</li><li>Action:</li><li>Added</li><li>Removed</li><li>Modified</li><li>Moved</li></ul> |
|  | DHCP Reservation | <ul><li>Type:</li><li>IPv4</li><li>IPv6</li><li>Action:</li><li>Added</li><li>Removed</li><li>Modified</li></ul> |
|  | DHCP Policy | <ul><li>Type:</li><li>IPv4</li><li>IPv4 server-wide</li><li>Action:</li><li>Added</li><li>Removed</li><li>Modified</li><li>Renamed</li></ul> |
| Removable media | Removable Storage Media\*\* | Netwrix Auditor doesn't report on floppy/optical disk and memory card storage medias. For removable storages, the When value reports actual time when a change was made and/or a target server was started. <ul><li>Device class:</li><li>CD and DVD</li><li>Floppy Drives</li><li>Removable Disk</li><li>Tape Drives</li><li>Windows Portable Devices When the Audit Object Access local audit policy and/or the Audit Central Access Policy Staging \ Audit Removable Storage advanced audit policies are enabled on the target server, the `gpupdate /force` command execution issues removable storage restart. These actions are disclosed in Netwrix Auditor reports, search, and activity summaries. These actions are system, not user-effected.</li></ul> |
| Scheduled tasks | Scheduled Task | <ul><li>Account Name</li><li>Application</li><li>Comment</li><li>Creator</li><li>Enabled</li><li>Parameters</li><li>Triggers</li></ul> |
| Local users and groups | Local Group | <ul><li>Description</li><li>Name</li><li>Members</li></ul> |
|  | Local User | <ul><li>Description</li><li>Disabled/Enabled</li><li>Full Name</li><li>Name</li><li>User can't change password</li><li>Password Never Expires</li><li>User must change password at next logon</li></ul> |

:::note
Netwrix Auditor reports the Who value for DNS configuration settings only if the DNS server runs on Windows Server 2012 R2. See the following Microsoft article for additional information: [Update adds query logging and change auditing to Windows DNS servers](https://support.microsoft.com/en-us/kb/2956577).
:::

| Component | Object type | Attributes |
| --- | --- | --- |
| DNS configuration | DNS Server | <ul><li>Address Answer Limit</li><li>Allow Update</li><li>Auto Cache Update</li><li>Auto Config File Zones</li><li>Bind Secondaries</li><li>Boot Method</li><li>Default Aging State</li><li>Default No Refresh Interval</li><li>Default Refresh Interval</li><li>Disable Auto Reverse Zones</li><li>Disjoint Nets</li><li>Ds Available</li><li>Ds Polling Interval</li><li>Ds Tombstone Interval</li><li>EDns Cache Timeout</li><li>Enable Directory Partitions</li><li>Enable Dns Sec</li><li>Enable EDns Probes</li><li>CD-ROM D Enable Netmask Ordering</li><li>Event Log Level</li><li>Fail On Load If Bad Zone Data</li><li>Forward Delegations</li><li>Forwarders</li><li>Forwarding Timeout</li><li>Is Slave</li><li>Listen Addresses</li><li>Log File Max Size</li><li>Log File Path</li><li>Log Level</li><li>Loose Wildcarding</li><li>Max Cache TTL</li><li>Max Negative Cache TTL</li><li>Name Check Flag</li><li>No Recursion</li><li>Recursion Retry</li><li>Recursion Timeout</li><li>Round Robin</li><li>Rpc Protocol</li><li>Scavenging Interval</li><li>Secure Cache Against Pollution</li><li>Send Port</li><li>Server Addresses</li></ul> |
|  | DNS Zone | <ul><li>Aging State</li><li>Allow update</li><li>Auto created</li><li>Data file name</li><li>Ds integrated</li><li>Expires after</li><li>Forwarder slave</li><li>Forwarder timeout</li><li>Master servers</li><li>Minimum TTL</li><li>No refresh interval</li><li>Notify</li><li>Notify servers</li><li>Owner name</li><li>Paused</li><li>Primary server</li><li>Refresh interval</li><li>Responsible person</li><li>Retry interval</li><li>Reverse</li><li>Scavenge servers</li><li>Secondary servers</li><li>Secure secondaries</li><li>Shutdown</li><li>TTL</li><li>User NB stat</li><li>Use WINS</li><li>Zone type</li></ul> |

:::note
Netwrix Auditor reports the Who value for DNS Resource Records only if the DNS server runs Windows Server 2012 R2. See the following Microsoft article for additional information: [Update adds query logging and change auditing to Windows DNS servers](https://support.microsoft.com/en-us/kb/2956577).
:::

| Component | Object type | Attributes |
| --- | --- | --- |
| DNS resource records | DNS AAAA | <ul><li>Container name</li><li>IPv6 Address</li><li>Owner name</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS AFSDB | <ul><li>Container name</li><li>Owner name</li><li>Server name</li><li>Server subtype</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS ATM A | <ul><li>ATM Address</li><li>Container name</li><li>Format</li><li>Owner name</li><li>Record class</li><li>TTL</li><li>Value</li><li>Zone type</li></ul> |
|  | DNS A | <ul><li>Container name</li><li>IP Address</li><li>Owner name</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS CNAME | <ul><li>Container name</li><li>FQDN for target host</li><li>Owner name</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS DHCID | <ul><li>Container name</li><li>DHCID (base 64)</li><li>Owner name</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS DNAME | <ul><li>Container name</li><li>FQDN for target domain</li><li>Owner name</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS DNSKEY | <ul><li>Algorithm</li><li>Container name</li><li>Key type</li><li>Key (base 64)</li><li>Name type</li><li>Owner name</li><li>Protocol</li><li>Record class</li><li>Signatory field</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS DS | <ul><li>Algorithm</li><li>Container name</li><li>Data</li><li>DigestType</li><li>Key tag</li><li>Owner name</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS HINFO | <ul><li>Container name</li><li>CPU type</li><li>Operating system</li><li>Owner name</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS ISDN | <ul><li>Container name</li><li>ISDN phone number and DDI</li><li>ISDN subaddress</li><li>Owner name</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS KEY | <ul><li>Algorithm</li><li>Container name</li><li>Key type</li><li>Key (base 64)</li><li>Name type</li><li>Owner name</li><li>Protocol</li><li>Record class</li><li>Signatory field</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS MB\*\* | <ul><li>Container name</li><li>Mailbox host</li><li>Owner name</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS MD | <ul><li>Container name</li><li>MD host</li><li>Owner name</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS MF | <ul><li>Container name</li><li>MF host</li><li>Owner name</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS MG | <ul><li>Container name</li><li>Member mailbox</li><li>Owner name</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS MINFO | <ul><li>Container name</li><li>Error mailbox</li><li>Owner name</li><li>Responsible mailbox</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS MR | <ul><li>Container name</li><li>Owner name</li><li>Replacement mailbox</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS MX | <ul><li>Container name</li><li>FQDN of mail server</li><li>Mail server priority</li><li>Owner name</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS NAPTR | <ul><li>Container name</li><li>Flag string</li><li>Order</li><li>Owner name</li><li>Preference</li><li>Record class</li><li>Regular expression string</li><li>Replacement domain</li><li>Service string</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS NS | <ul><li>Container name</li><li>Name servers</li><li>Owner name</li><li>TTL</li></ul> |
|  | DNS NXT | <ul><li>Container name</li><li>Next domain name</li><li>Owner name</li><li>Record class</li><li>Record types</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS PTR | <ul><li>Container name</li><li>Owner name</li><li>PTR domain name</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS RP | <ul><li>Container name</li><li>Mailbox of responsible person</li><li>Optional associated text (TXT) record</li><li>Owner name</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS RRSIG | <ul><li>Algorithm</li><li>Container name</li><li>Key tag</li><li>Labels</li><li>Original TTL</li><li>Owner name</li><li>Record class</li><li>Signature expiration (GMT)</li><li>Signature inception (GMT)</li><li>Signature (base 64)</li><li>Signer's name</li><li>TTL</li><li>Type covered</li><li>Zone type</li></ul> |
|  | DNS RT | <ul><li>Container name</li><li>Intermediate host</li><li>Owner name</li><li>Preference</li><li>Record class</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS SIG | <ul><li>Algorithm</li><li>Container name</li><li>Key tag</li><li>Labels</li><li>Original TTL</li><li>Owner name</li><li>Record class</li><li>Signature expiration (GMT)</li><li>Signature inception (GMT)</li><li>Signature (base 64)</li><li>Signer's name</li><li>TTL</li><li>Type covered</li><li>Zone type</li></ul> |
|  | DNS SRV | <ul><li>Container name</li><li>Host offering this service</li><li>Owner name</li><li>Port number</li><li>Priority</li><li>Record class</li><li>TTL</li><li>Weight</li><li>Zone type</li></ul> |
|  | DNS TEXT | <ul><li>Container name</li><li>Owner name</li><li>Record class</li><li>Text</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS WINS | <ul><li>Cache time-out</li><li>Container name</li><li>Don't replicate this record</li><li>Lookup time-out</li><li>Owner name</li><li>Record class</li><li>Wins servers</li><li>Zone type</li></ul> |
|  | DNS WKS | <ul><li>Container name</li><li>IP address</li><li>Owner name</li><li>Protocol</li><li>Record class</li><li>Services</li><li>TTL</li><li>Zone type</li></ul> |
|  | DNS X25 | <ul><li>Container name</li><li>Owner name</li><li>Record</li><li>Record class</li><li>TTL</li><li>X.121 PSDN address</li><li>Zone type</li></ul> |
| File shares | Share | <ul><li>Access-based enumeration</li><li>Caching</li><li>Description</li><li>Enable BranchCache</li><li>Encrypt data access</li><li>Folder path</li><li>Share permissions</li><li>User limit</li></ul> |


### Windows Server Registry Keys

If you want to monitor changes to system components on a Windows Server, ensure that you configure
Windows Registry audit settings on that Windows server.

This refers to the following keys:

- HKEY_LOCAL_MACHINE\SOFTWARE
- HKEY_LOCAL_MACHINE\SYSTEM
- HKEY_USERS\.DEFAULT

For these keys and subkeys, the following advanced permissions must be audited ("_Successful_" audit
type required):

- Set Value
- Create Subkey
- Delete
- Write DAC
- Write Owner

The following table lists all keys (and subkeys) involved in Windows Server auditing.

| Category       | Registry Keys                                                                                                     |
|----------------|-------------------------------------------------------------------------------------------------------------------|
| Hardware       | - HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\Tcpip\Parameters\Interfaces\*                              |
|                | - HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\Network\{4D36E972-E325-11CE-BFC1-08002BE10318}\*             |
|                | - HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\Class\{4D36E972-E325-11CE-BFC1-08002BE10318}\*               |
|                | - HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\*                                                           |
| General        | - HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\CrashControl\*                                               |
|                | - HKEY_LOCAL_MACHINE\SYSTEM\ControlSet001\Control\CrashControl\*                                                   |
|                | - HKEY_LOCAL_MACHINE\SYSTEM\ControlSet002\Control\CrashControl\*                                                   |
|                | - HKEY_LOCAL_MACHINE\Software\WOW6432NODE\Microsoft\Windows NT\CurrentVersion\*                                   |
|                | - HKEY_LOCAL_MACHINE\Software\Microsoft\Windows NT\CurrentVersion\*                                               |
| Software       | - HKEY_LOCAL_MACHINE\SOFTWARE\WOW6432NODE\MICROSOFT\WINDOWS\CURRENTVERSION\UNINSTALL\*                            |
|                | - HKEY_LOCAL_MACHINE\SOFTWARE\MICROSOFT\WINDOWS\CURRENTVERSION\UNINSTALL\*                                        |
| Services       | - HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\*                                                           |
|                | - HKEY_LOCAL_MACHINE\SYSTEM\ControlSet001\Services\*                                                               |
|                | - HKEY_LOCAL_MACHINE\SYSTEM\ControlSet002\Services\*                                                               |
| RemovableMedia | - SYSTEM\CurrentControlSet\Enum\*                                                                                  |


Consider that audit data for the registry keys themselves will not appear in Netwrix Auditor
reports, alerts, or search results, as the product uses it only as one of the sources for Activity
Record formation.

- You can configure these settings automatically using Netwrix Auditor, as described in the
  [Settings for Data Collection](/docs/auditor/10.8/admin/monitoringplans/create.md#settings-for-data-collection)
  topic. The product also applies the corresponding audit settings automatically after you select a
  checkbox under **Monitor changes to system components** on the **General** tab in the Windows
  Server data source properties.

Netwrix Auditor automatically adjusts audit settings only for the keys/subkeys involved in the
monitoring of selected components (granular adjustment). For example, if you selected **Services**,
the program adjusts the audit settings for the following subkeys:

- HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services(|\\.\*)
- HKEY_LOCAL_MACHINE\SYSTEM\ControlSet001\Services(|\\.\*)
- HKEY_LOCAL_MACHINE\SYSTEM\ControlSet002\Services(|\\.\*)

- To configure the audit settings manually, refer to the
  [Configure Windows Registry Audit Settings](/docs/auditor/10.8/configuration/windowsserver/windowsregistry.md) topic for additional information.

#### Monitoring Custom Registry Keys

**Step 1 –** On the computer where Auditor Server resides, navigate to _%Netwrix Auditor
installation folder%\Windows Server Auditing._

![customregistrykeyentry](/images/auditor/10.7/configuration/windowsserver/customregistrykeyentry.webp)

**Step 2 –** Edit the following parameters of the customregistrykeys.txt file:

`monitoring plan name,server name,registry key name`

For example:

`#*,productionserver1.corp.local,HKEY_LOCAL_MACHINE\\SYSTEM\\RNG`

**Step 3 –** Consider the following:

- Each entry must be a separate line.
- The product supports wildcards (\* and ?), except for the `registry key name` field. Put a backslash (\)
  in front of (\*), (?), (,), and (\) if they are a part of an entry value.
- The product treats lines that start with the # sign as comments and ignores them.

![customregistrykey](/images/auditor/10.8/configuration/windowsserver/customregistrykey.webp)

**NOTE:** In some cases, **Who** will be the system and **When** will be collection time, because
there is no necessary event in the Security log with this path.

## VM Template Cloning

Netwrix Auditor supports VM cloning, but you must complete an additional setup process before
deployment.

Every monitored VM instance gets a unique ID assigned for monitoring and data collection purposes.
To ensure proper operation, you must exclude the VM template from the monitoring scope beforehand.
Omitting the VM template allows Netwrix Auditor to assign unique IDs correctly and collect data
as intended.

**Step 1 –** In main Netwrix Auditor menu, select **Monitoring plans**.

**Step 2 –** Select your Windows Server monitoring plan and click **Edit**.

**Step 3 –** Choose the AD Container containing the template VM and click **Edit data source** in
the right pane.

**Step 4 –** In the left pane, select **Containers and Computers**.

**Step 5 –** Check the **Exclude these objects** checkbox and add the template VM by clicking **Add
Computer**.

The VM template server is now in the exclusions list and ready to use.
