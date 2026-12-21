---
title: Rename or Leave Out Fields
description: Rename or leave out the fields a destination receives, and learn the rules that apply to each name you choose.
sidebar_position: 8
---

Rename or leave out the fields a destination receives, and learn the rules that apply to each name you choose. Use this when your Security Information and Event Management (SIEM) system already uses other names for the same data, or when you don't want a destination to receive a field.

A change applies to one destination only. It changes the names of fields and which fields an event carries. It never changes a value, the order of the fields, the syslog header, the Common Event Format (CEF) header, or the envelope of a Splunk HTTP Event Collector (HEC) event. For the default names and values, see [Event Reference](event-reference.md).

## Change the Fields of a Destination

1. Open the destination's drawer. To change an existing destination, open the row's actions menu and select **Edit**. For steps, see [Manage Destinations](manage-destinations.md).
2. Find the **Fields** section. Its table has three columns: **Field**, **Sent as**, and **Send**.
3. To rename a field, enter the new name in the **Sent as** box of its row. The box shows the default name until you enter one. To keep the default name, leave the box empty.
4. To leave a field out, clear **Send** in its row. The **Sent as** box of that row is disabled until you select **Send** again.
5. Check the sample in **Sample event as it will be sent**. It updates a moment after each change.
6. Select **Save changes** for an existing destination, or **Add destination** for a new one.

If you change **Kind**, the table resets to the fields of the new kind. To undo every change, select **Use the default layout**. It empties every name and selects **Send** for every field. Save the destination to apply it.

The **Field** column shows each field's default name. A field that CEF writes as a custom field also shows "CEF custom field label (csN)", where `csN` is the key, such as `cs1`. For these fields, a rename changes the label text only. The key stays the same, so a SIEM that maps `cs1` keeps working. The fields are `cs1` to `cs6` and `c6a2`. The label of `c6a2` is `Source IPv6 Address` by default, for Internet Protocol version 6 (IPv6).

If you leave out a CEF custom field, the line carries neither the key nor its label. If you leave out `user` or `apiClient` for Splunk HEC, the whole object is left out.

## Fields You Can't Leave Out

Every event carries its entry id, time, action, and event kind, so you can't clear **Send** for these fields. You can rename them. Their **Send** boxes show the tooltip "Always sent".

| Destination | Fields that are always sent |
|---|---|
| Syslog | `externalId` and `cs3` (entry id), `rt` (time), `act` (action), and `cat` (event kind) |
| Splunk HEC | `id` (entry id), `createdAt` (time), `action`, and `eventKind` (event kind) |

Splunk HEC also writes `resourceType` by default, but you can leave it out.

If you rename the entry id, deduplicate on your name for it. In CEF, renaming `cs3` changes only its label, and `cs3` keeps its key. See [Delivery Guarantee and Limits](delivery.md).

## Rules for Names

Access Analyzer checks each name when you save, and the preview checks it as you type. Access Analyzer accepts a name when it meets all of these rules:

- It starts with a letter, then holds only letters, digits, and underscores, and is at most 63 characters long.
- It isn't the name of another field of the same destination. Names are compared without regard to case, so `Action` and `action` are the same name. This includes the default name of a field you left out, and a name you gave to another field.
- For a syslog destination, it isn't a CEF custom field key, such as `cs6`, `cn1`, `flexString1`, or `deviceCustomString1`, with or without `Label`.
- It isn't a name that your SIEM already reads as another field.

A name that is the field's own default name is always accepted. A different capitalization of it is accepted only when it also meets the first rule, so it isn't accepted for the default label of `c6a2`, which has spaces.

### Names Your SIEM Already Reads

If you give a field a name that the receiving system treats as a field of its own, the system reads it as that field instead of yours. Access Analyzer refuses these names:

- **Syslog.** Every key and full name in the CEF extension dictionary, in any case. Examples are `duser`, `dhost`, `deviceAction`, `destinationUserName`, `fname`, and `reason`.
- **Splunk HEC.** The envelope keys `time`, `host`, `source`, `sourcetype`, `index`, `event`, and `fields`, and the default fields of Splunk: `linecount`, `punct`, `splunk_server`, `eventtype`, `tag`, `timestartpos`, `timeendpos`, and the `date_` fields such as `date_hour`.

### Messages

The drawer shows a message on the row that has the problem, as written here:

| Message | What to do |
|---|---|
| "must start with a letter and hold only letters, digits and underscores, at most 63 characters" | Change the name to fit the first rule. |
| "is a CEF custom field, which takes a label; choose another name" | Choose a name that isn't a custom field key. |
| "is already the name of another field: " followed by that field's id | Choose a name that no other field has, or rename the other field. |
| "is a name the SIEM already reads as another field" | Choose a name that the SIEM doesn't read as a field of its own. |

A destination can have at most 64 renames and at most 64 left-out fields. Both catalogs are smaller than this, so you reach the limit only through the application programming interface (API).

A syslog message, header included, is at most 2,048 octets. Access Analyzer refuses field settings for a syslog destination whose longest possible record would pass that limit, even when every value is at its shortest. The drawer shows this message in its alert: "makes a syslog record too long to carry every value; use shorter names". Shorten the names you chose.

While a message shows, the sample event keeps its last good version, and the alert **Preview not updated** says what to fix.

## Test and Preview

**Sample event as it will be sent** uses the same code that builds the events Access Analyzer sends, with the fields, names, **Index**, and **Source type** on the screen. It doesn't read the saved destination or its secrets, and it sends nothing.

**Send test event** uses the fields and names on the screen, whether saved or not. See [Manage Destinations](manage-destinations.md).

## When Changes Apply

A saved change applies to the destination in about 30 seconds. This includes entries it replays after being off or after a failure. A batch is never mixed: each batch uses one set of names and fields.

An event that a SIEM already received keeps the names it was sent with.

## Releases and Rollbacks

Stored field settings never stop delivery. When Access Analyzer loads them, it cleans them so that they fit the release that is running, and the drawer shows the cleaned settings. The cleaning has three separate outcomes:

- **A later release adds a field whose default name is a name you already chose.** Your rename stays, and the new field is left out of that destination, so the drawer shows it with **Send** cleared. To send the new field, rename one of the two fields, then select **Send** for the new one.
- **A release no longer allows a rename you stored.** Access Analyzer removes that rename, and the field goes out under its default name. Your other renames and the fields you left out stay as they are.
- **The field settings of a syslog destination would no longer fit in 2,048 octets.** Access Analyzer removes every rename of the destination, so every field goes out under its default name. The fields you left out stay left out. Shorten the names, then save the destination again.

After a rollback to a release without this feature, the destination sends the fields you left out again, and the renamed fields go back to their default names. That release ignores the stored field settings and doesn't remove them, so they apply again after you upgrade.

## Receivers

- **rsyslog and syslog-ng.** Both accept a renamed key that has an underscore. The test used syslog-ng's key-value parser (`kv-parser`), because syslog-ng has no CEF parser.
- **rsyslog.** The CEF parser of rsyslog (`liblognorm`) drops the first character of the first key of the extension. By default, that key is `rt`. If you rename the first key, rsyslog shows the same cut on your name.
- **Microsoft Sentinel.** A renamed key that Sentinel maps no longer fills its column. It lands in `AdditionalExtensions` as `name=value`, with the other unmapped keys separated by semicolons. A rename of a custom field changes only its label, and the value stays in `DeviceCustomString1` to `DeviceCustomString6`. A key you leave out leaves its column empty. See [Forward Events to Microsoft Sentinel](microsoft-sentinel.md).
