---
title: "Exceptions Report"
description: "Review the Access Information Center server-level Exceptions report to find open shares and permissions granted to stale or disabled users on a selected server."
sidebar_position: 30
---

# Exceptions Report

The Exceptions report at the server level provides a list of exceptions that were found within
shares on the selected server. This report includes a Details table.

![Exceptions report at the server level](/images/accessinformationcenter/12.0/resourceaudit/filesystem/server/serverexceptions.webp)

An exception is defined as a problem or risk to data governance security. Exceptions include open
shares and permissions granted to stale or disabled users. This report will be blank if no
exceptions were found on the selected server. It is comprised of the following columns:

- Server Name – Name of the server
- Name – Type of exception found
- Description – Description of the exception type
- Count – Number of this type of exception found on the server

There is one table at the bottom displaying Details for the selected exception:

- Trustee Name – Owner of the trustee account
- Path – Location of the resource where the exception exists
