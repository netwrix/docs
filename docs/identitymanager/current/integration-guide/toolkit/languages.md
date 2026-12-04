---
title: "Languages"
description: "Learn how Identity Manager configures strings in multiple languages using _L1 to _L8 attribute suffixes and Language elements with ISO 639 and ISO 3166 codes."
sidebar_position: 50
---

# Languages

Some configuration string must be specified in multiple languages. For this, the name of the corresponding XML attribute is suffixed by `_L1`, `_L2`,... `_L8`. For example, the property _DisplayName_ of an [Entity Type](../../integration-guide/toolkit/xml-configuration/metadata/entitytype.md) can be specified in English and French:

```
<EntityType Identifier="Directory_User" DisplayName_L1="User" DisplayName_L2="Collaborateur">    ...
</EntityType>
```

Languages list must be specified by [Language](../../integration-guide/toolkit/xml-configuration/metadata/language.md) elements.

```
**<Language Code="en-US" IndicatorNumber="1" />  <Language Code="fr-FR" IndicatorNumber="2" />**
```

The code is a combination of an ISO 639 two-letter lowercase culture code associated with a language and an ISO 3166 two-letter uppercase subculture code associated with a country or region.

