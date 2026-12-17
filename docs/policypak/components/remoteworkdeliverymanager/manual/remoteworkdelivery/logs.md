---
title: "Logging Locations"
description: "Find where PolicyPak Remote Work Delivery Manager stores its log files and which logs to check when files don't copy as expected."
sidebar_position: 40
---

# Logging Locations

The most common problem with PolicyPak Remote Work Delivery Manager is that files do
not copy as expected. Here are some tips when trying to troubleshoot PolicyPak Remote
Work Delivery Manager.

The log files for PolicyPak Remote Work Delivery Manager are found in the following
folder: `%Programdata%\PolicyPak\PolicyPa`k Remote Work Delivery Manager. This is because PolicyPak Remote Work Delivery Manager affects the Computer side (and all users on that
computer). It's also possible there might be some user-side logins in the following folder:
`%appdata%\local\PolicyPak\PolicyPak Remote Work Delivery Manager`. But it will not be useful
because all PolicyPak Remote Work Delivery Manager work happens on the Computer side.
Therefore, you will want to check several files in the %Programdata%\PolicyPak\PolicyPak Remote Work
Delivery Manager folder.

These files are as follows:

- `ppUser_OnLogon.log`: New data is added to this log when Group Policy applies at the time of logon
  (and items are set for the User, not the Computer).
- `ppUser_Switched.log`: New data is added to this log when Group Policy applies at the time of
  logon (but items are set for the Computer).
- `ppUser_OnGroupPolicy.log`: New data is added to this log when Group Policy applies in the
  background (on GPupdate or when Group Policy applies in the background).
- `ppUser_onPolicyChanged.log`: New data is added to this log when Group Policy applies in the
  background or when a non-Group Policy method is used (MEMCM, PolicyPak Cloud, and so
  on).

Start troubleshooting by verifying that you are set up with the following scenarios:

- You have the GPO (or file).
- You have a collection within the GPO.
- You have the policies within the collection.

Figure 55 is an example of a PolicyPak Remote Work Delivery Manager log with some
annotations.

![tips_security_and_troubleshooting_6](/images/policypak/troubleshooting/remoteworkdelivery/tips_security_and_troubleshooting_6.webp)

Figure 55. An example of a PolicyPak Remote Work Delivery Manager log.

Then, to see details of what PolicyPak Remote Work Delivery Manager is trying to do,
you can open up the PP_Operational.log. There will be two PP_Operational logs for PolicyPak Remote Work Delivery Manager (see Figure 56):

- One for the User side (and switched mode) in
  `\appdata\<user>\PolicyPak\PolicyPak Remote Work Delivery Manager`
- One for the Computer side in `Programdata\PolicyPak\PolicyPak Remote Work Delivery Manager`

![tips_security_and_troubleshooting_7](/images/policypak/troubleshooting/remoteworkdelivery/tips_security_and_troubleshooting_7.webp)

Figure 56. Log files showing when a policy applies and when a policy reverts.

If needed, logs are automatically wrapped up and can be sent to support by [opening a support ticket](https://www.netwrix.com/tickets.html#/open-a-ticket) using the `PPLOGS.EXE` command on any endpoint
where the client-side extension is installed.


