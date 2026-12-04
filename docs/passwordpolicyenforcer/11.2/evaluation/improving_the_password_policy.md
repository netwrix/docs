---
title: "Improve the Password Policy"
description: "Enable character substitution detection and words typed backwards in the Similarity and Dictionary rules to improve the Password Policy Enforcer Users policy."
sidebar_position: 60
---

# Improve the Password Policy

Password Policy Enforcer rules have properties that control how Password Policy Enforcer enforces
them. You can improve
the effectiveness of the Users policy by enabling character substitution detection and
bi-directional analysis (words typed backwards) for the **Similarity** and **Dictionary** rules.

When you enable character substitution detection, Password Policy Enforcer searches passwords for
common character substitutions. For example, an S replaced with a $. If a password only complies
with the policy because of the substitution, then Password Policy Enforcer rejects the password.

Bi-directional analysis tests passwords with their characters reversed to stop users from
circumventing a rule by entering a non-compliant password backwards. For example, "drowssapym"
instead of "mypassword".

Click your policy name on the Configuration Console dashboard if needed.

**Step 1 –** Open the **Dictionary** rule.

![Open the Dictionary rule](/images/passwordpolicyenforcer/11.2/evaluation/evaldict.webp)

**Step 2 –** Select the **Detect character substitution** and **Detect words typed backwards** check
boxes.

**Step 3 –** Open the **Similarity** rule.

**Step 4 –** For **User logon name** select **Yes** for **Character substitution** and **Words typed
backwards**.

**Step 5 –** Click **Save**.

Test the improved policy with passwords that the previous policy accepted. Password
Policy Enforcer should reject all of them.

| Password | Result   | Reason                             |
| -------- | -------- | ---------------------------------- |
| tseTEPP  | Rejected | Similar to user logon name         |
| kravdraA | Rejected | Similar to word in dictionary file |
| Aardv@rk | Rejected | Similar to word in dictionary file |
