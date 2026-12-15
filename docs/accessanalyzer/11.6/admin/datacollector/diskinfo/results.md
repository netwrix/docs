---
title: "DiskInfo: Results"
description: "Select the disk properties an Access Analyzer query returns, such as drive letter, free space, disk size, and percent fragmentation."
sidebar_position: 20
---

# DiskInfo: Results

The Results page provides a checklist of the data that is available for return by the query. You
can select any number of options at once, but you must select at least one to complete
the wizard.

![Disk Info wizard Results page](/images/accessanalyzer/11.6/admin/datacollector/diskinfo/results.webp)

You can select properties individually, or use the **Select all** and **Clear all**
buttons. The following table describes the available options.

| Checklist Result              | Description                                                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| DriveLetter                   | Drive Letter of the drive being scanned                                                                             |
| GBDiskFreeSpace               | Total amount of free space on the scanned drive in GB                                                               |
| GBDiskSize                    | Total size of scanned disk in GB                                                                                    |
| MBDiskFreeSpace               | Total amount of free space on the scanned drive in MB                                                               |
| MBDiskSize                    | Total size of scanned disk in MB                                                                                    |
| PercentFree                   | Percentage of the scanned drive that is free                                                                        |
| VolumeLabel                   | Name of drive (if it exists)                                                                                        |
| FileSystemType                | Type of FileSystem configuration. This can include NTFS, FAT(12, 16, 32) and others                                 |
| DiskType                      | Kind of disk that is being used. These can include fixed, removable, shared, and so on.                             |
| ClusterSizer                  | If scanning a disk that is part of a cluster, this indicates the total size of the cluster that the disk is part of |
| FilePercentFragmentation      | Percent of used disk space that shows fragmentation                                                                 |
| FreeSpacePercentFragmentation | Percentage of free space on the disk that shows fragmentation                                                       |
| TotalPercentFragmentation     | Percentage of total disk space that shows fragmentation                                                             |
