---
title: "Installation"
description: "Learn how to install Netwrix Password Secure components, including the system landscape, recommended servers, and firewall rules and ports for each server."
sidebar_position: 20
---

# Installation

The following pages will provide you with all the information how to install the different Netwrix
Password Secure components.

## System landscape

The following overview presents a basic production Netwrix Password Secure system landscape. Version
9 allows the use of several database servers across all sites. These are then synchronized using
Microsoft SQL server tools. Any number of application servers can be made available for the client
connection. This ensures load distribution, and allows work without significant latency. This
technology offers enormous performance advantages, particularly in the case of installations that
are spread across worldwide locations.

## Client (presentation layer)

The client layer handles the representation of all data and functions, which are provided by the
application server.

## Application server (business logic)

The application server is entirely responsible for the control of the business logic. This server
only ever delivers the data for which the corresponding permissions are available. The multi-tier
architecture described at the beginning allows the use of several application servers and ensures
efficient load distribution.

## Database server (data storage)

Netwrix Password Secure uses Microsoft SQL Server to store data due to its widespread use, and its
ability to ensure high-performance access even in large and geographically scattered environments.
Smaller installations may also use the free SQL Express version.

## Conclusion

At least three servers are thus recommended:

- Database server (MSSQL)
- Application server (Netwrix Password Secure services)
- Web server (IIS, NginX, Apache 2)

:::warning
For databases in a production system, Netwrix recommendsusing a fail-safe cluster. Microsoft
SQL Server can replicate the data to a different data centre, e.g via WAN. Netwrix also recommends
providing a Windows server for each function. Separating the systems makes it easier to expand and
scale the system landscape at a later point. However, it isn't absolutely necessary to separate the
systems. Accordingly, all of the components can also be installed on one server in the case of
smaller installations or test environments.
:::

### Firewall rules / Ports

## MSSQL Server

- Port 1433 TCP for communication with application server (incoming)

### Application server

- Port 443 HTTPS for connection to the Netwrix Password Secure license server (outgoing)
- Port 11011 TCP for communication with clients or web server IIS (incoming)
- Port 11014 TCP for the backup service (usually doesn't need to be unlocked)
- Port 11016 TCP for the Web services (incoming; only when using the Web Application)
- Port 11018 TCP for real-time update (incoming)
- Port 1433 TCP for communication with SQL Server (outgoing)

### Webserver (Web Application)

- Port 443 HTTPS to access the webserver from the client (incoming)
- Port 11016 for communication to the application server (outgoing)
- Port 11018 for the real-time update (outgoing)

### Client

- Port 11011 TCP for communication with the application server (outgoing)
- Port 11018 TCP (outgoing)
- Port 52120 TCP with the add-on (outgoing)
