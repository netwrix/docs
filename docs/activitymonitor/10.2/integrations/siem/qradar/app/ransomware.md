---
title: "Ransomware Dashboard"
description: "Review suspected ransomware offenses, file activity details, and top file extensions in the Netwrix Activity Monitor App for QRadar dashboard."
sidebar_position: 20
---

# Ransomware Dashboard

The Ransomware Dashboard for QRadar shows a list of suspected ransomware events.

![Ransomware Dashboard for Netwrix Activity Monitor App for QRadar](/images/activitymonitor/9.0/siem/qradar/dashboard/ransomwaredashboard.webp)

The Ransomware dashboard contains the following cards:

- Offenses – List of offenses detected within QRadar from the file activity data as a potential
  ransomware attack

    - See the [Table Card Features ](/docs/activitymonitor/10.2/integrations/siem/qradar/app/app.md#table-card-features) topic for additional
      information.

- Details of Ransomware Attack – Tabular format of all file activity events for the selected offense
  which occurred over the specified time interval

    - Only visible after clicking Search on an offense
    - See the [Table Card Features ](/docs/activitymonitor/10.2/integrations/siem/qradar/app/app.md#table-card-features) topic for additional
      information.

- Breakdown of File Types – Pie chart of the top eight file extensions of the affected files for the
  selected offense

    - Only visible after clicking Search on an offense

The offenses generated within QRadar are based upon the Netwrix: Ransomware Detected rule that
is packaged with this application. to adjust this rule to better suit an organization’s
needs, refer to the IBM QRadar
[Rule management](https://www.ibm.com/support/knowledgecenter/SS42VS_7.2.6/com.ibm.qradar.doc/c_qradar_rul_mgt.html)
article on how to modify rules.
