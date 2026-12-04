---
title: "Switching from Standalone Mode to Server Mode within the Client"
description: "Switch PolicyPak from standalone mode to server mode by entering the remote server IP and port, then restart the client to use multi-user mode."
sidebar_position: 20
---

## Switching from Standalone Mode to Server Mode within the Client

**Step 1 –** When you are ready to start using the server, click the options icon in the upper right
corner of the GPCR window. Then select "Server mode (Pull Mode or Push Mode using Audit)," and
provide the remote server IP and remote server port. Then, click "OK." Note that local storage
becomes unavailable at this point because multi-user mode is enabled. Restart the PolicyPak GPCR client (admin console) to start using PolicyPak GPCR in multi-user mode
as shown in Figure 40.

![gpcr_server_with_push_mode_4](/images/policypak/grouppolicycompliancereporter/mode/push/gpcr_server_with_push_mode_4.webp)

Figure 40. Switching to server mode.

**Step 2 –** If, after switching to server mode, you receive the error shown in Figure 41, that
means the server is not found or is not responding. For troubleshooting, see the section "Tuning and
Troubleshooting."

![gpcr_server_with_push_mode_5](/images/policypak/grouppolicycompliancereporter/mode/push/gpcr_server_with_push_mode_5.webp)

Figure 41. The server connection error.

