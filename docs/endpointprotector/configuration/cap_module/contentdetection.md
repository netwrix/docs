---
title: "Content Detection, Remediation, and Compliance"
description: "Set up Endpoint Protector detection rules, denylists, allowlists, and context filters, plus HIPAA policies and Block and Remediate options."
sidebar_position: 20
---


# Content Detection, Remediation, and Compliance

Content detection identifies sensitive data across various file types and applications. Remediation
resolves policy violations, while compliance ensures adherence to regulations like HIPAA and GDPR.
By configuring detection rules, denylists, allowlists, and contextual filters, organizations can
control the transfer of sensitive information and mitigate risks associated with data leakage.

## Content Detection Summary

The Custom Detection Summary displays all predeﬁned content, custom content, regular expressions,
and HIPAA which were checked in the Content Aware Policy.

You can use the Content Detection Rule to deﬁne the policy by combining multiple criteria using the
operators **AND**, **OR**.

To edit a Content Detection Rule, click **Edit** and then, on the Deﬁne operation section, provide
the following information:

- Select operator - OR (default), **AND**
- Enable **Threshold** and enter the number adjacent to each entry from 1 to 1000; this will disable
  the Global Threshold setting from the Content Detection, Remediation, and Compliance section.
- Add item and select from the dropdown Personal Identifiable Information; before saving the
  operation, you can change PIIs by selecting from the dropdown list. To delete an entry from the
  list, click **x** adjacent to each PII.
- **Add group**

Use the up and down arrows or drag and drop an entry from the list to change the order from the
operation.

![Content Detection Summary](contentdetectionsummary.webp)

To Restrict Content Detection, select from the dropdown list the ﬁle types you want to apply the
Content Detection Rule to.

If no ﬁle type is set, the content deﬁned in the content Detection Rule will be searched in all the
ﬁle types that aren't blocked by this policy.

The Context Detection Rules let you specify the minimum or maximum number of contexts matches
for one or more threat types previously deﬁned in the Content Detection Rule and reducing false
positive detections.

:::warning
You can create Context Detection Rules only if you deﬁne a Content Detection Rule using
an OR operator.
:::


To create a new Context Detection Rules click **Add**, ﬁll in the following and then **Save**:

- Name – add a name for the context detection rule
- Apply Contextual for Items – select from the dropdown list the predeﬁned content selected in the
  Content Detection Rule
- Proximity – add a number between 50 and 3000
- Included Context – select the AND/OR operator and then select from the dropdown list the custom
  content, RegEx, or HIPPA you want to be included in the rule
- Excluded Context – select the AND/OR operator and then select from the dropdown list the custom
  content, RegEx, or HIPPA you want to be excluded from the rule

    :::note
    Custom content used in Content Detection rules will not be displayed in the included
    and excluded context dropdown lists.
    :::


- Apply context rule for - select if you want to apply the rule to All items or At least 1 item.

    :::note
    You can create a maximum number of 15 Context Detection Rules.
    :::


![Creating new Context Detection Rules ](contentdetectionrules.webp)

:::note
Global Contextual Detection has been removed in version 5.9.6.0. Contextual detection rules are
now configured at the policy level only — each Content Aware Protection policy and eDiscovery
policy can have its own set of up to 15 contextual detection rules.

For eDiscovery contextual detection configuration, see
[eDiscovery policies and scans](/docs/endpointprotector/configuration/ed_module/edpolicies.md).
:::


## Policy Denylists and Allowlists

The policy denylist and allowlist specify the content to be detected – it includes ﬁle type
ﬁltering, predeﬁned content ﬁltering, custom content ﬁltering, ﬁle allowlists, regular expressions
and domain allowlists, deep packet inspection, etc.

:::note
Upgrade to Endpoint Protector 5.9.4+ to take advantage of increased denylist/allowlist
capabilities: 1000 lists (previously 10/100) and 50,000 entries per list.
:::


### Policy Denylists

You can use the following Denylists:

- File Type - since many ﬁles (e.g.: Programming Files) are actually .TXT ﬁles, use extra
  precaution when selecting this ﬁle type to avoid unexpected effects.

    :::note
    File type detection will not always work accurately for some very large
    password-protected Microsoft Oﬃce ﬁles.
    :::


- Source Code - An N-gram based detection method is used to increase the accuracy of these ﬁle
  types. However, as various source code is closely linked together (e.g.: C, C++, etc.), these also
  are checked. To make things easier, Endpoint Protector automatically marks these correlations.
- Predeﬁned Content - ready-made detection items for personal and financial data. See [Predefined Content items](#predefined-content-items).
- Custom Content
- File Name
- File Location
- Regular Expressions
- HIPAA
- Domain and URL

![Policy Denylists](policydenylists.webp)

#### Predefined Content items

Predefined Content items detect common types of sensitive data, such as national identification numbers, tax numbers, passport and driving license numbers, bank and credit card numbers, and phone numbers and addresses. Most items are country-specific, and the console groups them by data type and then by country.

An item doesn't report every text that looks like the data. It reports a match only when the text has the expected format and passes the item's validity checks, such as a check digit or a valid value range. This reduces false positives.

To keep the number of logs and false positives low:

- Select only the items that apply to your region or to the data you must protect.
- Avoid selecting two items that detect the same kind of value, for example an ID item and an SSN item for the same country, so the same value isn't reported more than once.

The Custom Content, Regular Expressions, and HIPAA denylists detect data that Predefined Content doesn't cover.

#### Blocking Git

When Deep Packet Inspection is enabled, you can also block Git. Select **Git** in the policy's Source Code denylist (Endpoint Protector lists it as a Restricted App). Endpoint Protector then blocks Git-related actions (fetch, clone, push, pull) over HTTPS and over SSH (port 22), regardless of the git application used. This completely blocks Git. However, Deep Packet Inspection Allowlists let you allow a specific Git linked to a specific domain (for example, internalgit.mydomain.com) for HTTPS.

:::note
All Git traﬃc is encrypted therefore, allowing a speciﬁc domain will result in any ﬁle
transfers to be allowed, regardless of content or other policy restrictions deﬁned.
:::

:::warning
The Git setting applies to every computer where the policy applies, and the policy action doesn't control it. The EPP Server sends the Restricted Apps of all the policies that apply to a computer as one list, so Git is blocked even when the policy action is Report Only. Deep Packet Inspection Allowlists apply to web domains only and can't allow Git over SSH.
:::


For Git over HTTPS, if Git is selected from Restricted Apps, no Endpoint Protector client notiﬁcations and logs will be
generated for the Git-related actions (fetch, clone, push, pull).

When Endpoint Protector blocks Git over SSH, the EPP Client reports the event to the EPP Server with the reason Git over SSH and shows a notification titled DPI Git Over SSH.

### HIPAA Compliance

Any Content Aware Protection policy automatically becomes a HIPAA policy if any options from the
HIPAA tab are selected. The available options refer to FDA-approved lists and ICD terms. These will
automatically report or block transfer ﬁles containing PII like Health Insurance Numbers, Social
Security Numbers, Addresses, and much more.

![HIPAA Compliance](hipaacompliance.webp)

:::note
For a HIPAA policy to be effective and accurate, use
Contextual Detection Rules in conjunction with Predeﬁned Content and Custom Content ﬁlters. To
enhance precision, enable ‘Whole Word Only’ under Custom Content. The ICD-11
dictionary focuses solely on speciﬁc terms, not insurance codes.
:::


:::note
It is advisable to set appropriate thresholds and combinations of arguments to minimize
false positives for shorter disease descriptions
:::


### Policy Allowlists

You can use the following Allowlists:

- MIME Type
- Allowed Files
- File Location
- Network Share
- Email Domain
- URL Name
- Deep Packet Inspection

:::note
For detailed information on Denylists and Allowlist, refer to the
[Denylists and Allowlists](/docs/endpointprotector/configuration/denylistsallowlists/overview.md) topic.
:::


:::warning
The Content Aware Protection Policies continue to report and/or block sensitive data
transfers from protected computers even after they are disconnected from the company network. Logs
will be saved within the Endpoint Protector Client and will be sent to the Server after the
connection has been reestablished.
:::


![Policy Allowlists](policyallowlists.webp)

## DPI Monitored URL Categories

You can deﬁne the monitored URL categories the Deep Packet Inspection will ﬁlter. If none is
selected, Deep Packet Inspection will ﬁlter all content uploaded for any URL.

You can add, delete, and edit [Denylists and Allowlists](/docs/endpointprotector/configuration/denylistsallowlists/overview.md) from the
Denylists and Allowlists section.

![Deﬁne the monitored URL categories the Deep Packet Inspection](dpimonitored.webp)

## Policy Entities

The ﬁnal step in creating a policy is selecting the entities that it will apply to from the
available ones:

- Departments
- Groups
- Computers
- Users

:::note
If a Content Aware Policy was already enforced on a computer, user, group, or department,
when clicking on it, the corresponding network entities on which it was applied will be highlighted.
:::


You can also deﬁne a list of entities that will be excluded from the policy by selecting from the
Excluded section.

![Policy Entities](policyentities.webp)

## Block and Remediate Policies

Block and Remediate policies are a category of Content Aware Policies. This category of policies
gives the end-user the possibility to resolve the Content Aware threats by using justiﬁcations.

You can create Block and Remediate Content Aware Policies from the Content Aware Protection section,
Create Content Aware Policies, Policy Action, Block, and Remediate.

When detected, Content Aware threats are displayed:

- in the Endpoint Protector notiﬁer, the Content Aware tab
- as pop-up notiﬁcations if this option is enabled from the Settings section

To remediate the threat, the user has to follow these steps:

**Step 1 –** Open the Endpoint Protector notiﬁer and go to the **Content Aware Protection** tab.

**Step 2 –** Select the ﬁle for remediation and click Self **Remediate**.

![Block and Remediate Policies](blockremediateclient.webp)

**Step 3 –** On the Self Remediate section:

- select a **justiﬁcation** from the dropdown list
- add a **reason** for the justiﬁcation (if required)
- navigate to the custom **URL** situated under the logo
- add your credentials if the **Require Credentials** setting was enabled (click the username icon
  to refresh your current username)
- add the **number of minutes** needed to remediate the device (you can hover over the default
  number to view the maximum time interval)
- click **Authorize**

:::note
You can manage more settings for the Self Remediate feature from System Preferences and
[User Remediation](/docs/endpointprotector/admin/systempar.md#user-remediation) sections.
[User Remediation](/docs/endpointprotector/admin/systempar.md#user-remediation) sections.
:::


User Remediation for Content Aware Protection can remediate ﬁle transfers via web domains.

To apply User Remediation on speciﬁc web domains, enable Deep Packet Inspection from
Global/Computers/Users/Group. This feature will then be enabled by default for Browsers and Desktop
Email applications.

To enable Deep Packet Inspection for other applications, navigate to the **Content Aware
Protection** module, specifically the **Deep Packet Inspection** section, and manually activate it
in the **Actions** column.

![Configuring Self Remediate ](selfremediate.webp)

- When Deep Packet Inspection is enabled – you can apply User Remediation for ﬁles transferred on a
  speciﬁc web domain.

    For example; If you upload a ﬁle on uploadsite.com and apply User Remediation, you can only
    upload on uploadsite.com, not on otheruploadsite.com.

- When Deep Packet Inspection is disabled – you can only apply User Remediation for ﬁles transferred
  on a speciﬁc application.

    For example; If you upload a ﬁle on Chrome and apply User Remediation, you can upload the ﬁle on
    any URL from Chrome.

![Deep Packet Inspection Applications](dpiapplications.webp)

You can view the web domains used for the User Remediation in the Endpoint Protector Client, the
Content Aware Protection tab on the Web Domains column.

![selfremediatetwo](selfremediatetwo.webp)

## Applying multiple Content Aware Policies

Content Aware Protection is a very versatile tool for performing granular implementation
of actions regarding the report and/or block and report of ﬁles.

A Content Aware Policy is a set of rules for reporting or blocking & reporting the selected
information. All the other options left unchecked will be considered as Ignored by Endpoint
Protector.

When applying two policies to the same PC, you can block one type of ﬁle, for example, PNG
ﬁles, when they are uploaded through Mozilla Firefox, while a second policy is to report only PNG
ﬁles when they are uploaded through Internet Explorer. In the same way, you can report
only ﬁles that contain conﬁdential words from a selected dictionary that are sent through Skype,
while the second policy is to block the same ﬁles if they are sent through Yahoo Messenger.
Similarly, you can create combinations that block a ﬁle type or a ﬁle that contains
predeﬁned content/custom content/regular expression for one application, while letting it through
reporting it only for another.

The following rules are used in the application of one or more Content Aware Policies on a
computer/user/group/department for each separately selected item (e.g., a speciﬁc ﬁle type,
predeﬁned information, or a custom content dictionary):

| Policy A with Priority 1 | Policy B with Priority 2 | Policy C with Priority 3 | Endpoint Protector Action                    |
| ------------------------ | ------------------------ | ------------------------ | -------------------------------------------- |
| IGNORED                  | IGNORED                  | IGNORED                  | Information will not be blocked or reported. |
| IGNORED                  | IGNORED                  | REPORTED                 | Information will be reported.                |
| IGNORED                  | REPORTED                 | REPORTED                 | Information will be reported.                |
| REPORTED                 | REPORTED                 | REPORTED                 | Information will be reported.                |
| IGNORED                  | IGNORED                  | BLOCKED                  | Information will be blocked.                 |
| IGNORED                  | BLOCKED                  | BLOCKED                  | Information will be blocked.                 |
| BLOCKED                  | BLOCKED                  | BLOCKED                  | Information will be blocked.                 |
| IGNORED                  | REPORTED                 | BLOCKED                  | Information will be reported.                |
| IGNORED                  | BLOCKED                  | REPORTED                 | Information will be blocked.                 |
| REPORTED                 | IGNORED                  | BLOCKED                  | Information will be reported.                |
| BLOCKED                  | IGNORED                  | REPORTED                 | Information will blocked.                    |
| REPORTED                 | BLOCKED                  | IGNORED                  | Information will be reported.                |
| BLOCKED                  | REPORTED                 | IGNORED                  | Information will be blocked.                 |

:::warning
The information left unchecked when creating a policy will be considered as Ignored by
Endpoint Protector and not as Allowed.
:::


The deep packet inspection feature has been expanded to email scanning based on domain allowing.

![Applying multiple Content Aware Policies](capeditpolicy.webp)

:::info
HIPAA should be considered a Content Aware Policy that, besides the options in
the HIPAA tab, also has the following configuration:
:::


- All the File Types recognized should be included.
- All Personal Identiﬁable Information should be Country Speciﬁc to the United States (Address,
  Phone/Fax, and Social Security Numbers)
- Both Internet Protocol Addresses Access should be selected
- The URL and Domain Allowlists options should also be checked

HIPAA policies can be created and used on their own or in combination with regular policies, for
better control of the data inside the network. These policies are available for Windows, Mac OS X,
or Linux computers.

![HIPAA policies can be created and used on their own or in combination with regular policies](hipaapolicies.webp)
