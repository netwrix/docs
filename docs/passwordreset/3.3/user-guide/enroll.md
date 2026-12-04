---
title: "Enroll in Password Reset"
description: "Enroll in Password Reset by answering questions about yourself, so you can later reset your password and unlock your account."
sidebar_position: 10
---

# Enroll in Password Reset

Only enrolled users can reset their password and unlock their account. Users can enroll manually by
answering some questions about themselves, or they can be enrolled automatically if automatic
enrollment is enabled. Users only need to enroll once, but they can enroll again if they are locked
out of Password Reset, or if they want to change their questions or answers. See the
[Verification Codes](/docs/passwordreset/3.3/configuration/verification_tab.md#verification-codes) and
[Verification Tab](/docs/passwordreset/3.3/configuration/verification_tab.md) topics to configure verification code settings and automatic enrollment.

To manually enroll into Password Reset, complete these steps:

**Step 1 –** Click the **Enroll** item in the menu.

![using_npr_0](/images/passwordreset/3.3/evaluation/using_npr_1_1.webp)

**Step 2 –** Enter a **Username**, **Domain**, and **Password**.

**Step 3 –** Enter an e-mail address if the **E-mail** text box is visible. See the
[Options](/docs/passwordreset/3.3/configuration/enroll_tab.md#options) topic to configure whether an e-mail address is required for enrollment.

**Step 4 –** Select a question from each of the **Question** dropdown lists, and enter an answer to
each question in the **Answer** text boxes.

**Step 5 –** Click **Next**, and then click **OK** to return to the menu.

:::note
Windows increments the bad password count in Active Directory when a user tries to enroll
with an incorrect password. This may trigger a lockout if the Windows account lockout policy is
enabled.
:::
