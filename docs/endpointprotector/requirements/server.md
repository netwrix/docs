---
title: "Server Sizing"
sidebar_label: "Server"
description: "Find minimum CPU, RAM, and disk sizing for an Endpoint Protector server by endpoint count and enabled modules, up to 20,000 endpoints."
sidebar_position: 20
---


# Server Sizing

These guidelines define the minimum server requirements according to Netwrix best practices. Netwrix recommends assigning higher resources than the minimum for improved performance and stability. For migration plans or environments with regular data exports or API calls, Netwrix recommends increasing EPP Server sizing. When configuring storage, use SSD drives whenever possible. The following sections detail server sizing best practices based on the number of modules and connected clients.

| **Number of endpoints** | **Modules**  | **CPU Cores** | **RAM** | **HDD** |
|-------------------------|--------------|---------------|---------|---------|
| 300                     | DC+CAP       | 2             | 4       | 320     |
| 300                     | DC+CAP+eD+EE | 4             | 4       | 320     |
| 600                     | DC+CAP       | 4             | 6       | 750 GB  |
| 600                     | DC+CAP+eD+EE | 4             | 8       | 750 GB  |
| 1000                    | DC+CAP       | 8             | 8       | 1 TB    |
| 1000                    | DC+CAP+eD+EE | 8             | 12      | 1 TB    |
| 1500                    | DC+CAP       | 8             | 12      | 1 TB    |
| 1500                    | DC+CAP+eD+EE | 8             | 16      | 1 TB    |
| 2000                    | DC+CAP       | 8             | 16      | 1 TB    |
| 2000                    | DC+CAP+eD+EE | 8             | 16      | 1 TB    |
| 2500                    | DC+CAP       | 8             | 16      | 2 TB    |
| 2500                    | DC+CAP+eD+EE | 12            | 16      | 2 TB    |
| 3000                    | DC+CAP       | 12            | 16      | 3 TB    |
| 3000                    | DC+CAP+eD+EE | 12            | 20      | 3 TB    |
| 5000                    | DC+CAP       | 12            | 24      | 3 TB    |
| 5000                    | DC+CAP+eD+EE | 12            | 32      | 3 TB    |
| 7000                    | DC+CAP       | 12            | 32      | 4 TB    |
| 7000                    | DC+CAP+eD+EE | 16            | 48      | 4 TB    |
| 10000                   | DC+CAP       | 16            | 48      | 4 TB    |
| 10000                   | DC+CAP+eD+EE | 16            | 48      | 4 TB    |
| 13000                   | DC+CAP       | 16            | 56      | 4 TB    |
| 13000                   | DC+CAP+eD+EE | 16            | 64      | 4 TB    |
| 15000                   | DC+CAP       | 16            | 64      | 4 TB    |
| 15000                   | DC+CAP+eD+EE | 16            | 72      | 4 TB    |
| 18000                   | DC+CAP       | 16            | 72      | 4 TB    |
| 18000                   | DC+CAP+eD+EE | 16            | 80      | 4 TB    |
| 20000                   | DC+CAP       | 16            | 80      | 4 TB    |
| 20000                   | DC+CAP+eD+EE | 16            | 96      | 4 TB    |


**Key Terms / EPP Modules** <br />
DC = Device Control <br />
CAP = Content Aware Protection <br />
eD = eDiscovery <br />
EE = Enforced Encryption <br />

:::tip
Adjusting the server sizing is the first troubleshooting step to take when the server is slow or unstable. If the server doesn't have enough RAM, it starts using swap, which slows down the processing and display of logs and can make the server slow or unresponsive. If you suspect this, contact Netwrix Support. To fix it, assign more RAM to the virtual machine, and then restart it.

As a best practice, monitor the hardware utilization of the EPP appliance (CPU, RAM, swap, and disk) all the time, using your virtualization platform or monitoring tools. For disk space, you can also use the **Server Disk Space** system alert. See [Create a system alert](/docs/endpointprotector/admin/alerts.md#create-a-system-alert). Trends over time show whether a high load was a one-time peak or a constant load, and they tell you when to increase the resources before stability is affected.
:::

:::note
If your deployment exceeds 20,000 endpoints, consult Netwrix Support to determine the appropriate server sizing for your environment.
:::
