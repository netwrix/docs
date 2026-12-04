---
title: "Customize a Native Notification"
description: "Set your own cshtml templates for Identity Manager native notifications by copying the defaults, editing them, and configuring a Notification Template element."
sidebar_position: 70
---

# Customize a Native Notification

This guide shows how to set a template other than the default one for native notifications.

## Overview

Identity Manager natively sends notifications for usual cases. See the [Native Notifications](../../../integration-guide/notifications/native) topic for additional information.

These native notifications are based on cshtml templates available inside the `Runtime` folder. If the provided templates don't meet your exact needs, then they can be replaced by personalized templates.

## Customize a Native Notification

Customize a native notification by proceeding as follows:

1. Among the
[Notification Template](../../../integration-guide/toolkit/xml-configuration/notifications/notificationtemplate), get the identifier of the notification whose templates are to be replaced. See the [Notification Template](../../../integration-guide/toolkit/xml-configuration/notifications/notificationtemplate) topic for additional information.

    > For example, to customize the notification for one-way password reset: `OneWayPasswordReset`.

2. In `Runtime/NotificationTemplates`, copy to the configuration folder the cshtml templates
associated to the notification that need to be overridden.

  > For example, can copy the template for the email's body but keep the provided template for
  > the subject. Then have: `Conf/Templates/MyOneWayPasswordReset.cshtml`.
>
    > Let's say that we also need to customize the email's subject in French which is the language
    > 2: `Conf/Templates/MyOneWayPasswordReset_Subject.fr.cshtml`

3. Customize the templates previously copied to the configuration folder.
4. Configure an XML element
[Notification Template](../../../integration-guide/toolkit/xml-configuration/notifications/notificationtemplate) with the identifier collected at step 1, and the relative paths to the customized templates.

    > For example:
>
    > ```
>
    > <NotificationTemplate Identifier="OneWayPasswordReset" BodyTemplate_L1="./Templates/MyOneWayPasswordReset.cshtml" SubjectTemplate_L2="./Templates/MyOneWayPasswordReset_Subject.fr.cshtml" />
>
    > ```

