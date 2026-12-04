---
title: "Logging Locations"
description: "Find where Netwrix PolicyPak Feature Manager for Windows stores its log files and which logs to check when a feature isn't installed or uninstalled as expected."
sidebar_position: 10
---

# Logging Locations

The most common problem users experience with Netwrix PolicyPak
Feature Manager for Windows is that they don't see a feature installed or uninstalled as expected.
Here are some tips when trying to troubleshoot PolicyPak Feature Manager for Windows.

The log files for PolicyPak Feature Manager for Windows's are found in the following
folder:

`%Programdata%\PolicyPak\PolicyPak Feature Manager for Windows`. This is because PolicyPak Feature Manager for Windows affects the Computer side (and all users on that computer). It's
also possible there might be some user-side logins in the following folder:

`%appdata%\local\PolicyPak\PolicyPak Feature Manager for Windows.` But they will not be useful
because all work related to PolicyPak Feature Manager for Windows happens on the
Computer side.

There are several files to check in the folder. These files are as follows:

- `ppComputerOperational.log`. This is the log where you can see exactly what PolicyPak Feature Manager for Windows believes it has accomplished, any error conditions, and if the
  computer has a pending reboot or not.
- `ppUser_OnLogon.log`. New data is added to this log when Group Policy applies at the time of logon
  (and items are set for the User, not the Computer).
- `ppUser_Switched.log`. New data is added to this log when Group Policy applies at the time of
  logon (but items are set for the Computer).
- `ppUser_OnGroupPolicy.log`. New data is added to this log when Group Policy applies in the
  background (or on GPupdate).
- `ppUser_onPolicyChanged.log`. New data is added to this log when Group Policy applies in the
  background or when a non–Group Policy method is used (Microsoft Endpoint Manager [SCCM and
  Intune], PolicyPak Cloud, and so on).

Start troubleshooting by verifying that you are set up with the following scenarios:

- You have the group policy object (GPO) or file.
- You have a collection within the GPO.
- You have the policies within the collection.

Figure 45 shows an example of a PolicyPak Feature Manager for Windows log with some
annotations during a single run/GPupdate.

![troubleshooting](/images/policypak/troubleshooting/feature/troubleshooting.webp)

![troubleshooting_1](/images/policypak/troubleshooting/feature/troubleshooting_1.webp)

![troubleshooting_2](/images/policypak/troubleshooting/feature/troubleshooting_2.webp)

Figure 45. An example of a PolicyPak Feature Manager for Windows log.

Then, to see details of what PolicyPak Feature Manager for Windows is trying to do,
you can open up the PPComputerOperational.log (see Figure 46) located at
`Programdata\PolicyPak\PolicyPak Feature Manager for Windows`.

![troubleshooting_3](/images/policypak/troubleshooting/feature/troubleshooting_3.webp)

![troubleshooting_4](/images/policypak/troubleshooting/feature/troubleshooting_4.webp)

Figure 46. Log files showing when a policy installs and uninstalls items.

If needed, logs are automatically wrapped up and can be sent to support by [opening a support ticket](https://www.netwrix.com/tickets.html#/open-a-ticket) using the `PPLOGS.EXE` command on any endpoint
where the client-side extension (CSE) is installed.


