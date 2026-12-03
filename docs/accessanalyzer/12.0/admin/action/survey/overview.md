---
title: "Survey Action Module"
description: "Use the Access Analyzer Survey action module to build web-based surveys with your own questions and email a survey link to targeted recipients."
sidebar_position: 100
---

# Survey Action Module

Use this action module to create surveys and make them available to targeted recipients via email.
For example, a survey can solicit feedback from clients or poll employees on company issues.

The Survey Action Module Wizard builds customizable, web-based surveys containing questions created
by the user. After you define the survey, specify a list of recipients. When executing
the action, the process simultaneously sends an email to the recipients containing a link to the
survey and creates a web page to host the survey.

:::warning
This module sends one or more electronic messages to a selected audience. Before
executing the action, ensure the audience consists of only the members you want to include. Netwrix recommends
using this and all other Access Analyzer actions with caution.
:::


## Survey Action Source Table Configuration

All data tables used in Access Analyzer action modules require certain data columns.
In addition, individual action modules including Survey may have their own column requirements. The
Survey action module requires a column containing well-formatted email addresses (for example,
`hfinn@netwrix.com`) for your recipients.

## Survey Action Module Wizard

The Survey action module is configured through the Survey Action Module Wizard, which contains the
following wizard pages:

- Welcome
- [Survey: Template](/docs/accessanalyzer/12.0/admin/action/survey/template.md) (Legacy feature)
- [Survey: Introduction](/docs/accessanalyzer/12.0/admin/action/survey/introduction.md)
- [Survey: Questions](/docs/accessanalyzer/12.0/admin/action/survey/questions.md)
- [Survey HTML Style](/docs/accessanalyzer/12.0/admin/action/survey/htmlstyle.md)
- [Survey: Web Server](/docs/accessanalyzer/12.0/admin/action/survey/webserver.md)
- [Survey: Mail – Properties](/docs/accessanalyzer/12.0/admin/action/survey/mailproperties.md)
- [Survey: Mail – Message](/docs/accessanalyzer/12.0/admin/action/survey/mailmessage.md)
- [Survey: Test Survey](/docs/accessanalyzer/12.0/admin/action/survey/testsurvey.md)
- [Survey: Summary](/docs/accessanalyzer/12.0/admin/action/survey/summary.md)

The Welcome page displays first and gives an overview of the action module. The navigation pane
contains links to the pages in the wizard.

![Survey Action Module Wizard Welcome page](/images/accessanalyzer/12.0/admin/action/survey/welcome.webp)

To proceed, click **Next** or use the Steps navigation pane to open another page in the wizard.
