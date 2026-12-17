---
title: "Usercube-New-OpenIDSecret"
description: "Generate a hash from an OpenID client secret, or a random one, with the Identity Manager New-OpenIDSecret tool, then enter it in the OpenIdClient configuration."
sidebar_position: 270
---

# Usercube-New-OpenIDSecret

This tools generates an hash. In practice, we hash a client secret but the tool can generate
randomly a hash without an input string. The name of the executable is:
�Usercube-New-OpenIDSecret.exe'.

## Examples

```

    ./identitymanager-New-OpenIDSecret.exe --client-secret
    Shared secret for 'secret' is 'K7gNU3sdo+OL0wNhqoVWhr3g6s1xYv72ol/pe/Unols='

```

The output shows the client secret and its hashed version. It must be entered in the
[OpenIdClient](/docs/identitymanager/6.1/integration-guide/toolkit/xml-configuration/access-control/openidclient/index.md)
configuration.

## Arguments

| Argument Name            | Details                                                                                                                           |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| --client-secret optional | **Type** String **Description** Open id client secret that will be hashed by the program.                                         |
|                          |                                                                                                                                   |
| ---                      | ---                                                                                                                               |
| --log-level optional     | **Type** LogLevel **Description** Level of log information among: `Verbose`; `Debug`; `Information`; `Warning`; `Error`; `Fatal`. |
