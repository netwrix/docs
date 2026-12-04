---
title: "Usercube-Server"
description: "Learn how to run the main Usercube Server with the --urls argument, set the URLs it listens to, and check the log shown at startup."
sidebar_position: 350
---

# Usercube-Server

This tool runs the main Usercube Server.

## Examples

With a properly configured environment, the following command runs the server. It listens on two
different ports:

```
./identitymanager-Server.exe --urls "http://localhost:5000;http://localhost:5001"
```

When the Server starts, the following log should be displayed (if the log level is set to
_Information_):

```
[xx:xx:xx INF] Now listening on: http://localhost:5000
[xx:xx:xx INF] Now listening on: http://localhost:5001

```

## Arguments

| Argument Name   | Details                                                                 |
| --------------- | ----------------------------------------------------------------------- |
| --urls required | **Type** String **Description** URL(s) that the server is listening to. |
