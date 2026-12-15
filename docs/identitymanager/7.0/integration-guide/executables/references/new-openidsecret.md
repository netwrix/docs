---
title: "Usercube-New-OpenIDSecret"
description: "Learn how to hash an OpenID client secret, or generate a random hash, with the Identity Manager tool for the OpenIdClient configuration."
sidebar_position: 270
---

# Usercube-New-OpenIDSecret

This tool generates a hash. In practice, it hashes a client secret but the tool can generate randomly a hash without an input string. The name of the executable is Usercube-New-OpenIDSecret.exe.

## Examples

```shell
./Usercube-New-OpenIDSecret.exe --client-secret Shared secret for 'secret' is 'K7gNU3sdo+OL0wNhqoVWhr3g6s1xYv72ol/pe/Unols='
````


The output shows the client secret and its hashed version. It must be entered in the [OpenIdClient](../../../integration-guide/toolkit/xml-configuration/access-control/openidclient) configuration.

## Arguments

 | Argument Name | Details | 
 | --- | --- | 
 | --client-secret   optional | __Type__    String   __Description__ OpenID client secret that will be hashed by the program. | 
 | --- | --- | 
 | --- | --- | 
 | --log-level   optional | __Type__    LogLevel   __Description__ Level of log information among: ```Verbose```; ```Debug```; ```Information```; ```Warning```; ```Error```; ```Fatal```. | 
````

