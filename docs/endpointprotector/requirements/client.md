---
title: "Client"
description: "Learn how the Netwrix Endpoint Protector Client runs on Windows, macOS, and Linux, its resource usage, and the security exclusions to configure."
sidebar_position: 20
---

# Client

The Netwrix Endpoint Protector Client runs natively on Windows, macOS, and Linux, on both x86
64-bit and ARM64 hardware, enforcing the same data protection policies regardless of operating
system or CPU architecture.

## Lightweight, Cross-Platform Design

The Endpoint Protector Client doesn't require OS kernel-level integration. This design reduces the
risk of conflicts with other security applications, such as antivirus, Endpoint Detection and Response (EDR), and Host-based Intrusion Prevention System (HIPS) solutions, and keeps the Client's footprint on the endpoint to a minimum.

### Kernel Independence

The Client doesn't inject kernel-level drivers or extensions on Windows, macOS, or Linux. This
avoids the stability and compatibility risks associated with kernel-mode components, such as system
crashes from driver conflicts or extension issues after an OS update.

On Linux specifically, this also means the Client doesn't depend on Dynamic Kernel Module Support
(DKMS) and doesn't require a rebuild each time you update the kernel, removing the operational
risk — common with kernel-module-based agents — of endpoint protection breaking after a routine
kernel update.

### Cross-OS Feature Parity

The Client maintains feature parity across Windows, macOS, and Linux for Device Control (DC),
Content Aware Protection (CAP), and eDiscovery. The Enforced Encryption Client, which provides FIPS
140-3 validated removable media encryption, offers full parity between Windows and macOS. Enforced
Encryption Client isn't available for Linux; Device Control policies protect Linux endpoints
instead.

:::note
For the supported operating systems and lifecycle policy for each platform, see
[Client Supportability](/docs/endpointprotector/gettingstarted/supportability/client-supportability.md).
:::

## Resource Consumption

The Endpoint Protector Client has one of the smallest footprints of any similar solution on the
market. The resources it consumes or the bandwidth it uses is insignificant. The processing power
and bandwidth the Client uses depend on the functions, settings, and policies in use, and on
the endpoint’s hardware configuration. In an idle state, the base requirements are:

- CPU: At least 1 GHz dual-core x86 64bit  or ARM64bit architecture CPU.
- RAM: 30 MB
- Bandwidth: Less than 1 Kbs (Kilobit per second) when idle. This may increase depending on usage
  when sending logs or uploading shadow files.

:::note
For Content Aware Protection and eDiscovery scanning, you need more CPU and RAM.
:::

The following table shows the resource consumption when all modules are enabled, functions are
active, and policies are configured for a stress test:

| Module    | Device Control                                                            | Content Aware Protection                                                  | eDiscovery                                                                |
| --------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| CPU       | 1 GHz                                                                     | 1 GHz (in general) > 1 GHz (during scanning)                              | 1 GHz (in general) > 1 GHz (during scanning)                              |
| RAM       | 30 MB                                                                     | 30 MB (in general) > 30 MB (during scanning)                              | 30 MB (in general) > 30 MB (during scanning)                              |
| Bandwidth | < 1 Kbs (when idle) > 1 Kbs (when sending logs or uploading shadow files) | < 1 Kbs (when idle) > 1 Kbs (when sending logs or uploading shadow files) | < 1 Kbs (when idle) > 1 Kbs (when sending logs or uploading shadow files) |

These CPU figures apply equally to x86 64-bit and ARM64 architectures.

## Security Exclusions

To maintain the optimal performance and stability of the Endpoint Protector Client, configure
security exclusions within third-party security software, such as antivirus, EDR, and HIPS
solutions. The Endpoint Protector Client is lightweight, but certain antivirus
programs may scan its files and processes intensively, which can impact performance.

**Importance of Exclusions**

The Endpoint Protector Client logs data in small, frequent increments. Antivirus software may
attempt to scan each entry as the Client writes it, which can lead to:

- Timeouts on larger files due to extended antivirus scanning.
- Increased RAM and CPU usage, as both Endpoint Protector and antivirus processes compete for system
  resources.
- Potential client stability issues, as well as reduced Deep Packet Inspection visibility and
  performance.

To prevent these conflicts and allow the Endpoint Protector Client to function without interference,
add exclusions for specific files, folders, and processes on Windows, macOS, and Linux, as described
in the following sections.

:::warning Important
Before escalating any Endpoint Client performance issue, first configure and deploy the security tool
exclusions listed in the following sections for EPP on the affected endpoint, then reboot the
computer.
:::

### Temporary Files Created for OCR

When the EPP Client scans an image with optical character recognition (OCR), it first saves a temporary copy of the image on the endpoint. The Client writes these files to `/var/tmp/epp` on macOS and Linux, and to `C:\Windows\Temp\epp` on Windows. The Client names each file with a hash of its content and an extension that matches the image type: `.png`, `.jpeg`, `.gif`, `.bmp`, `.tif`, or `.jp2`.

The Client removes these files itself. When it tracks more than 50 files, it deletes the ones it hasn't used for an hour, and it deletes the remaining ones when the service stops normally. The Client doesn't remove orphaned files, which are the files that an unexpected stop, such as a crash, leaves behind. Delete them manually from the `epp` temporary folder (`/var/tmp/epp` on macOS and Linux, `C:\Windows\Temp\epp` on Windows). Stop the EPP Client service before you delete the files.

### Recommended Exclusions for Windows

**Service Level Exclusions**

```
cssguard
Endpoint Protector
Netwrix Endpoint Protector Notifier
```

**Folder Level Exclusions**

```
C:\Program Files\CoSoSys\Endpoint Protector\*
  Alternative:
  C:\Program Files\CoSoSys\Endpoint Protector\EPPservice.exe
  C:\Program Files\CoSoSys\Endpoint Protector\sslsplit.exe
  C:\Program Files\CoSoSys\Endpoint Protector\cssguard.exe
  C:\Program Files\CoSoSys\Endpoint Protector\EPPNotifier.exe
  C:\Program Files\CoSoSys\Endpoint Protector\BrowserBroker.exe <- EPP versions before 2601
  C:\Program Files\CoSoSys\Endpoint Protector\EppExtensionHost.exe <- EPP Versions starting 2601
C:\Windows\System32\config\systemprofile\AppData\Local\CoSoSys\EPP*
C:\Program Files\CoSoSys\Endpoint Protector\winocr.exe
C:\Program Files\CoSoSys\Endpoint Protector\i386\Wow64ProcHelper.exe
```

**File Level Exclusions**

```
C:\Program Files\CoSoSys\Endpoint Protector\EPPservice.exe
C:\Program Files\CoSoSys\Endpoint Protector\sslsplit.exe
C:\Program Files\CoSoSys\Endpoint Protector\cssguard.exe
C:\Program Files\CoSoSys\Endpoint Protector\EPPNotifier.exe
C:\Program Files\CoSoSys\Endpoint Protector\BrowserBroker.exe <- EPP versions before 2601
C:\Program Files\CoSoSys\Endpoint Protector\EppExtensionHost.exe <- EPP Versions starting 2601
  Alternative:
  C:\Program Files\CoSoSys\Endpoint Protector\*
C:\Windows\System32\drivers\cssdlp20.sys
C:\Windows\System32\drivers\cssredir.sys
C:\Windows\System32\drivers\cssdcflt.sys
C:\Windows\System32\drivers\cssnwtap.sys
C:\eppclient.log
C:\eppsslsplit.log
C:\Program Files\CoSoSys\Endpoint Protector\winocr.exe
C:\Program Files\CoSoSys\Endpoint Protector\i386\Wow64ProcHelper.exe
```

**Process Level Exclusions**

```
cssguard.exe
EPPNotifier.exe
EPPservice.exe
BrowserBroker.exe <- EPP versions before 2601
EppExtensionHost.exe <-- EPP Versions starting 2601
winocr.exe
Wow64ProcHelper.exe
```

**Registry level exclusions**

```
Computer\HKEY_CURRENT_USER\SOFTWARE\Microsoft\Windows
NT\CurrentVersion\AppCompatFlags\Compatibility Assistant\Store\
  Key:
  C:\Program Files\CoSoSys\Endpoint Protector\EPPNotifier.exe
HKEY_LOCAL_MACHINE\DRIVERS\DriverDatabase\DriverPackages\cssdlp20.inf_*
HKEY_LOCAL_MACHINE\DRIVERS\DriverDatabase\DriverPackages\cssdcflt.inf_*
HKEY_LOCAL_MACHINE\SOFTWARE\Google\Chrome\NativeMessagingHosts\com.cososys.epp_browser_broker
HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows\CurrentVersion\DIFx\DriverStore\cssdcflt.inf_*
HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows\CurrentVersion\DIFx\DriverStore\cssdlp20.inf_*
HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows\CurrentVersion\DIFx\DriverStore\cssdlp20_*
HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows\CurrentVersion\DIFx\DriverStore\sieflt20_*
```

### Recommended Exclusions for macOS

**Folder Level Exclusions**

```
/Applications/EndpointProtectorClient.app/*
/private/etc/epp/*
/private/var/tmp/epp/*
```

**File Level Exclusions**

```
/Applications/EndpointProtectorClient.app/Contents/MacOS/EppClient
/Applications/EndpointProtectorClient.app/Contents/MacOS/sslsplit
/Applications/EndpointProtectorClient.app/Contents/MacOS/netdlp_setup
/Applications/EndpointProtectorClient.app/Contents/Applications/EppNotifier.app/Contents
/MacOS/EppNotifier
/var/log/eppclient.log
/var/log/eppsslsplit.log
/Applications/EndpointProtectorClient.app/Contents/MacOS/EndpointProtectorClient
```

**Process Level Exclusions**

```
EppClient
sslsplit
netdlp_setup
EppNotifier
EndpointProtectorClient
```

### Recommended Exclusions for Linux

**Folder Level Exclusions**

```
/opt/cososys/*
/var/log/epp-client/*
```

**File Level Exclusions**

```
/opt/cososys/sbin/epp-client-daemon
/opt/cososys/sbin/epp_sslsplit
/opt/cososys/sbin/epp_netdlp_setup
/opt/cososys/sbin/netdlp_scripts/linux_install_certicates.sh
/opt/cososys/bin/epp-client
/var/log/epp-client/epp_client_daemon.log
/var/log/epp-client/eppsslsplit.log
/opt/cososys/sbin/epp_collect_dpi_info_linux.sh
```

**Process Level Exclusions**

```
epp-client-daemon
epp-client
epp_sslsplit
epp_netdlp_setup
linux_install_certicates.sh
epp_collect_dpi_info_linux.sh
```

Applying these exclusions allows the Endpoint Protector Client to operate smoothly alongside other security products, ensuring both functionality and protection across endpoints.
