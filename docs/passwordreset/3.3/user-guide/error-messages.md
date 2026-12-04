---
title: "Error Messages"
description: "Learn how Password Reset shows validation and critical errors, and where an administrator changes the message text in the HTML templates."
sidebar_position: 60
---

# Error Messages

Validation errors appear in a red box below the page instructions. Validation errors are normally
caused by invalid user input. You can often resolve them by changing the value of one or more input
fields and resubmitting the form.

![using_npr_12](/images/passwordpolicyenforcer/11.0/passwordreset/administration/using_npr_12.webp)

Critical errors appear on their own page. These errors are mostly a result of configuration or
system errors. Password Reset may write an event to the Windows Application event log on the Password Reset
Server computer when a critical error occurs. Users can sometimes overcome a critical error by
following the instructions in the error message, but most critical errors are beyond the user's
control.

![using_npr_13](/images/passwordpolicyenforcer/11.0/passwordreset/administration/using_npr_13.webp)

Validation and critical error messages are stored in the HTML templates. You can modify the default
messages by editing the templates. See
[Resource Strings](/docs/passwordreset/3.3/configuration/html-templates.md#resource-strings) for details on editing validation and error message text.
