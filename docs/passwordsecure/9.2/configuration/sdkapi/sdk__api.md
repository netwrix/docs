---
title: "SDK / API"
description: "Learn how to use the Netwrix Password Secure SDK and API with C# and JavaScript, from downloading the SDK and creating a PsrApi object to logging in."
sidebar_position: 80
---

# SDK / API

API: This interface lets you "address Netwrix Password Secure externally" to, for
example, read data for other programs. The API can only be accessed via the wrappers (SDK) using C#
and JavaScript.

In the JavaScript version of the API, all enums can be found under the global object "PsrApiEnums".

## Requirements and download

The SDK can be downloaded from the Customer Information System.

## Using the API

The central object is "PsrApi". It contains various "managers" that contain the entire business
logic. First a "PsrApi" object must be created. The only transfer parameter of this class is the
endpoint of the Netwrix Password Secure WebServices. If the Web Application is in use,
`https://Web Application-url/api` can be used as the endpoint. Otherwise the Netwrix Password Secure
Server, i.e. `app-server01:11016`, must be used directly.

## Login

If you don't log in to the system in advance, it isn't possible to use the API. The first
parameter for the login method is the desired database, followed by the user name and password. It
is important to all methods for running the API that initiate a server call are
implemented asynchronously. “Task” objects are returned in C# and “Promise” objects are returned in
JavaScript.

## Technical documentation

You can find the complete technical documentation for the SDK
[here](https://help.passwordsafe.de/api/v9/).
