---
title: "Version 9.2.5.33325"
description: "Learn what is new in Netwrix Password Secure, including a health check endpoint, a TOTP warning message, password history retrieval, and an XSS fix."
sidebar_position: 6
---

# New

#### Server
- A new endpoint for health checks was implemented to the Netwrix Password Secure service.

# Improvements

#### Extended view (on Windows & web)
- A problem was resolved, that prevented the retrieval of password histories
- During the configuration of a TOTP factor with a wrong token, a warning message will now be shown.

#### Extended view (on web)
- Small visual adjustments ensure a more consistent display in the web app.

# Fixes

#### Web app (basic and extended view)
- A potential XSS vulnerability has been fixed.