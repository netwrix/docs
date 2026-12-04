---
title: "Usercube-Manage-History"
description: "Purge old history, optimize versions, and remove duplicates in the Usercube database to reduce its size and enhance database performance."
sidebar_position: 260
---

# Usercube-Manage-History

This tool optimizes the data history stored in the database, reducing its size and enhancing database performance.

The inner workings of this executable are based on the `ValidFrom` and `ValidTo` attributes that specify the validity period of a given assignment. These attributes are inside the following tables which are the tables actually purged: `ur_resources`; `ur_resourcelinks`; `up_assignedcompositeroles`; `up_assignedsingleroles`; `up_assignedresourcenavigations`; `up_assignedresourcetypes`.

### Protected resources

When purging `ur_resources`, resources that are still referenced by other product data (assignments, workflows, certifications, etc.) are treated differently from fully unreferenced resources:

- **Referenced (protected)**: the most recently expired row is kept, with only `Id`, `Type`, `ValidFrom`, `ValidTo` and `DisplayName_L*` retained.
- **Unreferenced**: all expired rows are deleted entirely.

This preserves a traceable record of the resource for audit purposes.

## Examples

**Purge before a period**

To clean the database **periodically**, it can be purged of all the history older than a given period of time.

The following example deletes all the history from the database that is more than 12-month old:

Code attributes enclosed with `<>` need to be replaced with a custom value before entering the script in the command line.

```shell
./Usercube-Manage-History.exe <b>--purge-before-months 12</b> --database-connection-string "data source=.;Database=Usercube;Integrated Security=SSPI;Min Pool Size=10;encrypt=false;"
```

**Purge before a date**

The database can be purged of all history older than a given date.

The following example deletes all the history from the database older than May 26th 1993:

Code attributes enclosed with `<>` need to be replaced with a custom value before entering the script in the command line.

```shell
./Usercube-Manage-History.exe <b>--purge-before-date 19930526</b> --database-connection-string "data source=.;Database=Usercube;Integrated Security=SSPI;Min Pool Size=10;encrypt=false;"
```

**Optimize**

The database's history can be optimized by removing intermediate versions based on their age, for example keeping only one version the last week, one per month the last 6 months and then one per year for 3 years.

The following example reduces the history from the database, keeping at most one history version per interval. Here we keep one version per day (1440 minutes) in the last 7 days, then one version per month (43920 minutes) in the last 6 months before the previously defined period, then one version per year (525960 minutes) in the last 2 years before the previously defined periods.

![Schema - Optimize](/images/identitymanager/tools_managehistory_schema.webp)

For each period, if there is more than one version (i.e. `ValidFrom` is inside the interval), the versions are merged in the following way:

- The latest version is kept
- The oldest date is kept (that is, in the database, the `ValidFor` is equal to the one of the
oldest version in the considered period).

Code attributes enclosed with `<>` need to be replaced with a custom value before entering the script in the command line.

```shell
./Usercube-Manage-History.exe <b>--optimize "1440:7 43920:6 525960:2"</b> --database-connection-string "data source=.;Database=Usercube;Integrated Security=SSPI;Min Pool Size=10;encrypt=false;"
```

If you want to configure a time period when there is no purge and all history is kept as is, then you can specify a short duration that allows a single change, for example only one minute. The following example copies the previous one, in addition we want to keep all changes of the last 6 hours (360 minutes): `--optimize 1:360 1440:7 43920:6 525960:2`.

**Clean duplicates**

As given data can have several versions in the database, redundant rows can be deleted and replaced with one row that covers the consolidated time range.

The following example remove all duplicates in the database.

Code attributes enclosed with `<>` need to be replaced with a custom value before entering the script in the command line.

```shell
**./Usercube-Manage-History.exe <b>--clean-duplicates</b> --database-connection-string "data source=.;Database=Usercube;Integrated Security=SSPI;Min Pool Size=10;encrypt=false;"**
```

The following example remove all duplicates induced by the `pwdLastSet` property.

Code attributes enclosed with `<>` need to be replaced with a custom value before entering the script in the command line.

```shell
./Usercube-Manage-History.exe <b>--clean-duplicates</b> --excluded-resource-columns "pwdLastSet" --database-connection-string "data source=.;Database=Usercube;Integrated Security=SSPI;Min Pool Size=10;encrypt=false;"
```

**Solicit memory rather than the database**

To reduce the database load, the tool's optimizations can be made via the local device's memory.

The following example deletes all the history from the database that is more than 12-month old, **the optimizations being computed in memory instead of in the database**:

Code attributes enclosed with `<>` need to be replaced with a custom value before entering the script in the command line.

```shell
./Usercube-Manage-History.exe <b>--purge-before-months 12</b> <b>--in-memory</b> --database-connection-string "data source=.;Database=Usercube;Integrated Security=SSPI;Min Pool Size=10;encrypt=false;"
```

## Arguments

 | Argument Name | Type | Description | 
 | --- | --- | --- | 
 | <b>--clean-duplicates</b> optional | No Value | Removes duplicate historical data. | 
 | --entity-type required if --excluded-resource-columns is set | String | When using `<b>--clean-duplicates</b>` option, defines the entity type (Id or Identifier) that should have its duplicates removed from the `UR_Resources` table. | 
 | --excluded-resource-columns required if --entity-type is set | String list | When using `<b>--clean-duplicates</b>` option, defines the list of column names (the name of the columns in the `UR_Resources` table, or the Identifier of the corresponding um_entityproperty) to exclude when comparing rows of `UR_Resources` table. | 
 | <b>--in-memory</b> default value: False | No value | Performs optimizations in memory instead of the database. It implies heavy memory consumption but light SQL load. | 
 | --optimize optional | String list | Reduces the history and optimizes the versions that are kept based on the precision given through ranges in the argument. A range is specified by a duration in minutes followed by the number of occurrences. For example 60:10 defines a range of 60 minutes repeated 10 times, or 10 snapshots repeated at 60 minute intervals. For each interval, at most one version is kept in the history. The intervals are evaluated in the given order from now, backwards. In the previous example, it means the more recent versions are kept with a high precision (one per day initially), then with lesser and lesser precision (one per month and then one per year). If the data has not changed over an interval, no optimization can be done. | 
 | --purge-before-date optional | String | Deletes all the history older than the given date in the yyyyMMdd format. For `ur_resources`, referenced resources are kept; see [Protected resources](#protected-resources). |
 | --purge-before-months optional | String | Deletes all the history older than the given number of months. For `ur_resources`, referenced resources are kept; see [Protected resources](#protected-resources). |
 | --database-connection-string required | String | Connection string of the database. | 

The available actions (clean duplicates; purge; optimize) are all optional, but at least one must be used in the executable command.
