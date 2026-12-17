---
title: "Aspects"
description: "Learn how Usercube aspects handle concerns that cut across workflows, with types that modify values, assert input, run scripts, and send notification emails."
sidebar_position: 10
---

# Aspects

An aspect is a modularization of a concern that cuts across multiple workflows. Usercube uses
aspects to perform some specific actions at given workflow steps.

> For example, an aspect can assert a given user's input is valid.

- #### [AddChangeAspect](/docs/identitymanager/6.1/integration-guide/toolkit/xml-configuration/workflows/aspects/addchangeaspect/index.md)
    Modifies a given property value.- ####
    [AssertValueAspect](/docs/identitymanager/6.1/integration-guide/toolkit/xml-configuration/workflows/aspects/assertvalueaspect/index.md)
    Checks whether the value of a given property satisfies a given condition.- ####
    [AssertValueRequiredAspect](/docs/identitymanager/6.1/integration-guide/toolkit/xml-configuration/workflows/aspects/assertvaluerequiredaspect/index.md)
    Checks whether a given property has a non-null value.- ####
    [BuildUniqueValueAspect](/docs/identitymanager/6.1/integration-guide/toolkit/xml-configuration/workflows/aspects/builduniquevalueaspect/index.md)
    Computes a unique value for a given property.- ####
    [InvokeScriptAspect](/docs/identitymanager/6.1/integration-guide/toolkit/xml-configuration/workflows/aspects/invokescriptaspect/index.md)
    Executes a customized script.- ####
    [InvokeWorkflowAspect](/docs/identitymanager/6.1/integration-guide/toolkit/xml-configuration/workflows/aspects/invokeworkflowaspect/index.md)
    Launches a workflow.- ####
    [NotificationAspect](/docs/identitymanager/6.1/integration-guide/toolkit/xml-configuration/workflows/aspects/notificationaspect/index.md)
    Sends a notification email to one or several users.
