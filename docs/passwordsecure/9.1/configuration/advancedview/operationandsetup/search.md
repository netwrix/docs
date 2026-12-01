---
title: "Search"
description: "Learn how to use quick search and list search in Password Secure to find records, combine search terms, exclude words with a minus sign, and use Ctrl + Q."
sidebar_position: 60
---

# Search

## Search overview

With the help of the search, it's possible to find data stored in the database efficiently
according to selected criteria. Basically, there are 2 search modes:

1. Quick search

In the upper right section of the ribbon, there's a search field, which scans the module that's
open. This is a full-text search that scans all fields and tags except the password field.

![quick search](/images/passwordsecure/9.1/configuration/advanced_view/operation_and_setup/search/installation_with_parameters_41-en.webp)

The fast search is closely linked to the
[Filter](/docs/passwordsecure/9.1/configuration/advancedview/operationandsetup/filter/filter.md),
because search queries are converted directly into one or several content filters. You can also
separate search terms using spaces, for example, **Cook Daniel**. This search creates two
separate content filters, which are logically linked with “and” +. This means that both words must
occur in the data record. The sequence is irrelevant. If the ordering needs to be taken into
account, the search term must be enclosed in quotation marks: **“Cook Daniel”**. The search isn't
case sensitive. No distinction is made between upper and lower case.

:::note
You can access quick search directly via \* Ctrl + Q\*.
:::

**Negations in the quick search**

Negations restrict the results to such an extent that certain criteria may not be met. The following
example searches for all records that contain the expression \* Delphi , **but not the expression
swiss. The notation, which must be entered in the quick search, is: Delphi -swiss**

![quick search](/images/passwordsecure/9.1/configuration/advanced_view/operation_and_setup/search/installation_with_parameters_42-en.webp)

2. List search

With the list search in the header of the
[List view](/docs/passwordsecure/9.1/configuration/advancedview/operationandsetup/list_view.md),
the results of the filter can be searched further. This type of search is available in almost every
list. Scans only the filtered results. Password fields aren't searched. The search is
live, so the result is further refined with every additional character that's entered. Automatic
“highlighting” takes place in yellow colour.

![list search](/images/passwordsecure/9.1/configuration/advanced_view/operation_and_setup/search/installation_with_parameters_43-en.webp)

A direct database query is performed when the filter is executed. The list search only searches
within the query already made.

:::note
The list search is hidden by default and can be activated with “Ctrl + F”
:::

