---
title: "Dictionary Rule"
description: "Configure the Password Policy Enforcer Dictionary rule to reject guessable passwords, set tolerance and wildcard options, and create a custom dictionary file."
sidebar_position: 60
---

# Dictionary Rule

The Dictionary rule rejects passwords that are vulnerable to guessing, hybrid, and precomputed
attacks. These attacks can crack weak passwords in seconds, and they can be very effective if
passwords are based on common words.

![Dicitonary Rule](/images/passwordpolicyenforcer/11.1/administration/dictionary.webp)

There are two Dictionary rules in each password policy. You can use the second rule with a different
dictionary file, or to enforce a more tolerant policy for passphrases by disabling the primary rule
for long passwords.

Select the **Dictionary** checkbox to enable the Dictionary rule.

Browse to a dictionary file. Password Policy Enforcer installs a sample file **Dict.txt** in the **\Program Files\Netwrix\Password Policy Enforcer\\** folder. This file is sorted and ready to use. It contains
approximately 257,000 words, names, and acronyms.

Select the **Detect inclusion of non-alpha characters** checkbox if Password Policy Enforcer should
remove all non-alphabetic characters during analysis. This allows Password Policy Enforcer to reject
passwords such as "myp8asswor8d."

Select the **Detect character substitution** checkbox if Password Policy Enforcer should reject
passwords that rely on character substitution to comply with this rule.

Select the **Detect words typed backwards** checkbox if Password Policy Enforcer should
additionally test passwords with their characters reversed. Enabling bi-directional analysis stops
users from circumventing this rule by reversing the order of characters in their password. For
example, a user may enter "drowssapym" instead of "mypassword".

Select the **Wildcard analysis** checkbox if Password Policy Enforcer should search for wildcard
templates in the dictionary file. Wildcard templates are specially formatted dictionary words that
Password Policy Enforcer uses to reject a range of passwords. The Dictionary rule supports two
wildcard template formats:

<table>
<thead>
<tr>
<th>Format</th>
			    <th>Example</th>
			    <th>Description</th>
		    </tr>
	  </thead>
	    <tbody>
		  <tr>
			  <td valign="top">Prefix</td>
			  <td>
			    <table>
			      <tbody>
						  <tr>
							  <td>!!BAN*!!</td>
						  </tr>
						  <tr>
							  <td>!!2*!!</td>
						  </tr>
			      </tbody>
			    </table>
			  </td>
			  <td>
				  <table>
				    <tbody>
					    <tr>
					      <td>Rejects passwords that start with BAN. For example:&#160;band, banish, ban, bank, etc.</td>
					    </tr>
					    <tr>
						    <td>Rejects passwords that start with the numeric character 2. For example: 2ABC, 2123, etc. </td>
					    </tr>
					  </tbody>
				  </table>
			  </td>
		  </tr>
		<tr>
			<td valign="Top">
				Suffix
			</td>
			<td valign="Top">
				!!*ING!!
			</td>
			<td>
				Rejects passwords that end with ING. For example:&#160;pushing, howling, trying, etc.
			</td>
		</tr>
	</tbody>
</table>


Password Policy Enforcer performs partial matching even if Wildcard analysis is disabled. For example, the dictionary
word "password" rejects the passwords "My**Password**$", "**Password**100", and
"12**password**34" even if Wildcard analysis is disabled.

Wildcard analysis should only be used to limit matching to the characters at the start or end of a
password.

Enabling Wildcard analysis slightly increases search times, so only enable this option if the
dictionary file contains wildcard templates. The sample dictionary file included with Password
Policy Enforcer doesn't contain any wildcard templates.

Choose a value from the Tolerance dropdown list to specify the maximum number of consecutive matching characters that Password Policy Enforcer tolerates before rejecting a password. For example, the dictionary word "**sword**" and the password "4my**sword**%" contain five consecutive matching characters (shown in bold). Password Policy Enforcer rejects this password if the tolerance is four or lower, and accepts it if the tolerance is five or higher.

Click the **Browse** button to select a dictionary file, or enter a path into the text box. The path
can contain environment variables like %SystemRoot%. Password Policy Enforcer installs a sample dictionary in the
\Program Files (x86)\Password Policy Enforcer\ folder. Read the dictionary file from a
local disk. Using a shared dictionary degrades performance, and could jeopardize security.

:::note
The `\Program Files (x86)\` folder doesn't exist on 32-bit Windows, so move the
dictionary into the `\Program Files\Netwrix\Password Policy Enforcer\` folder if you have 32-bit and 64-bit
computers sharing a common Password Policy Enforcer configuration.
:::


Click the **Sort** button if the dictionary file is being used with Password Policy Enforcer for the
first time, or if words have been added to the file since it was last sorted. The Password Policy
Enforcer Configuration Console will sort and reformat the file so that Password Policy Enforcer can use
it. Sorting also removes duplicate words, so the sorted file may be smaller than the original.

Click the **Messages** tab to customize the Password Policy Client rule inserts. If both Dictionary
rules have identical inserts, then only one of the inserts is shown in the corresponding Password
Policy Client message if the password is rejected by both rules.

## Creating a Custom Dictionary

You can add words to the sample dictionary file, or download larger dictionary files from the
Internet. Always sort a dictionary file before using it with Password Policy Enforcer, and ensure
that all computers have a local copy of the updated and sorted file.

The custom dictionary should meet the following requirements:

1. The dictionary should begin and end with a blank line.
2. Capitalize all words.
3. Press the Sort button after pointing to a file in the dictionary rule.

:::note
If you are using a custom dictionary, use a different filename. The default
dictionary file (dict.txt) may be replaced during an upgrade.
:::


## Dictionary File Replication

Password Policy Enforcer doesn't distribute dictionary file updates to other computers, but you can
use the Windows Distributed File System to ensure that all domain controllers have the latest
dictionary file. Copy the dictionary file into the Sysvol share on one domain controller, and the
Distributed File System will copy the file into the Sysvol share of all other domain controllers.
Configure the Dictionary rule to read the file from \\127.0.0.1\sysvol\your.domain\filename.txt

The path above only works if the computer has a Sysvol share. This won't be the case if you are
using a workstation for policy testing, or if you are using Password Policy Enforcer to enforce
local polices. If you are using Password Policy Enforcer for local policies and want all computers
to receive dictionary file updates, then use the Sysvol share for file replication and a script or
scheduled task to copy the file to a local folder.
