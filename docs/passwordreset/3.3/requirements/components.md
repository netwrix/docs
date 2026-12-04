---
title: "System Components"
description: "Learn about the Password Reset Web Interface and Server components, the optional client, and how they can share one server or run on separate ones."
sidebar_position: 20
---

# System Components

Password Reset has two server components, and an optional client. Both server components can be
installed on one server, or they may be installed on separate servers if your web server is in a
DMZ.

## The Web Interface

The Web Interface is the component that users interact with. It accepts user requests, encrypts
them, and sends them to the Password Reset Server. The Web Interface must be installed on a server
running IIS 7 or later.

## The Netwrix Password Reset Server

The Password Reset Server is the component that performs requests on behalf of users. It receives
requests from the Web Interface, checks the user's credentials, and performs the requested task if
the credentials are valid.

![installing_npr](/images/passwordreset/3.3/evaluation/installing_npr.webp)

:::note
Microsoft SQL Server Compact is installed with the Password Reset Server. SQL Server
Compact is free to use, and should only be removed if you move the database to SQL Server. SQL
Server Compact is an embedded database. Unlike SQL Server, you don't need to configure or manage
it. See the [Working with the Database](/docs/passwordreset/3.3/admin/database/working_with_the_database.md) topic for additional
information.
:::
