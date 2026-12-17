---
title: "Enable-DistributionGroup"
description: "Learn how to mail-enable a distribution group in directory with this GroupID commandlet, including its syntax, required parameter, and example."
sidebar_position: 20
---

# Enable-DistributionGroup

This commandlet makes a distribution group in directory mail-enabled.

GroupID maintains a history for this commandlet, which you can view in GroupID portal, against the
**History** node in the left panel.

## Syntax

```
Enable-DistributionGroup
-Identity <string>
[-IdentityStoreId <int>]
[-SecurityToken <CustomClaimsPrincipal>]
[-Credential <pscredential>]
[<CommonParameters>]
```

## Required Parameter

- Identity

Example:

The following command mail-enables a distribution group specified by the **Identity** parameter,
using the credentials of current user logged-on to the identity store.

```
Enable-DistributionGroup -Identity "CN=Smart_Training,OU=Recruiting,DC=HR,DC=Imanami,DC=US"
```

See Also

- [All Commands](/docs/directorymanager/11.0/managementshell/commands.md)
- [Mail-Enable/Disable Groups Commands](/docs/directorymanager/11.0/managementshell/mailenableddisabledgroups/overview.md)
- [Parameters](/docs/directorymanager/11.0/managementshell/parameters.md)
