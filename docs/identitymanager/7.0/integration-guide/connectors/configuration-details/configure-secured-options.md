---
title: "Configure Secured Options"
description: "Configure secured options in a connection's parameters in Identity Manager, using a simple field or key-value fields that stay hidden once saved."
sidebar_position: 30
---

# Configure Secured Options

This guide shows how to configure secured options to ensure data security in a connection's parameters.

## Overview

A connection's parameters fall into two categories: regular or secured options.

The particularity of secured options is that, once set, they will never again be shown to users. Hence, extra care should be taken while specifying them.

There are several types of secured options: a simple field or multiple key-value fields.

## Configure a Secured Option

Configure a secured option by proceeding as follows:

1. Among a connection's parameters, identify the secured option:

    - for a simple field:

        ![AD creation](/images/identitymanager/securedoptions_adlogin_v603.webp)

    - for multiple key-value fields:

        ![SQL connection string](/images/identitymanager/securedoptions_keyvalue_v603.webp)

Contrary to simple fields, multiple-key-value secured options aren't restricted to a given property. They are arbitrary and can be set to anything.

2. Fill the fields and, if needed, click the eye icon to make the content visible.

    ![Eye Icon](/images/identitymanager/iconeye_v600.svg)

    > For example, for a simple field in an AD connection, the **Login** and **Password** are by
    > default hidden with ??????:
>
    > ![Login Secured Options Hidden](/images/identitymanager/securedoptions_adexample_v603.webp)
>
    > ![Login Secured Options Revealed](/images/identitymanager/securedoptions_adexamplevisible_v603.webp)

    > For example, for multiple key-value fields in an SQL connection, some elements of the
    > connection string might be sensitive and need to be hidden:
>
    > ![SQL connection string](/images/identitymanager/securedoptions_sqlexample1_v603.webp)
>
    > In this example, the database name and the minimal pool size are secured options:
>
    > ![SQL Secured option filled](/images/identitymanager/securedoptions_sqlexample2_v603.webp)

    > Another example of multiple key-value fields in a Powershell connection:
>
    > ![Powershell Secured option hidden](/images/identitymanager/securedoptions_powershellexample_v603.webp)

3. Once saved, any secured option's value can no longer be seen. However, it can still be modified
by deleting the value and re-specifying it.
