---
title: "Directory Services"
description: "Import and synchronize Users, Computers, and Groups from Active Directories into Endpoint Protector, and set up Microsoft Entra ID group synchronization."
sidebar_position: 110
---


# Directory Services

From this section, you can import and synchronize the entities (Users, Computers, and Groups) from
the company's Active Directories. Base Search Path and Advanced Groups Filter scope synchronization
to specific organizational units or groups, so large, multi-region Active Directory structures with
many entities sync efficiently without importing the entire directory.

![Import and synchronize the entities (Users, Computers, and Groups) from the company's Active Directories](directoryservices.webp)


:::note
Netwrix provides this section of the documentation as a best-effort guideline to support deployment. Since third-party products can change frequently, the screenshots and images may not always reflect the latest interfaces or features. For the most up-to-date information, refer to the official resources from the product vendor.
:::

## Microsoft Active Directory

You can create and manage connections from the Directory Services, Microsoft Active Directory
section. The required information includes the Connection Type, Server, Port, Username, and
Password.

![Manage connections from the Directory Services](newconnection.webp)

:::note
When importing many entities, use Base Search Path to show only relevant information. Importing the entire AD structure can slow the import tree display.
:::


To verify the information is correct, click Test.

:::note
If you use an encrypted connection type (SSL or TLS), the EPP Server must trust the certificate that the domain controller presents. For this, the public certificate of the certificate authority that issued it (the root and any intermediate certificates) must be in the certificate store of the EPP appliance. If the domain controller also validates the client certificate of the appliance (mutual TLS), the appliance needs a client certificate and its private key, issued by a certificate authority that the domain controller trusts. Deploying these certificates is done on the appliance back end. Contact Netwrix Support, who guide you through it.

If you must secure the connection but don't specifically need LDAPS on port 636, you can use TLS (StartTLS) on port 389 instead. The same certificate requirements apply.
:::

After you create a new connection, it appears in the synchronization list, where you can edit it
to include the required entities.

For the deﬁned connections, several synchronization options are available. From this section, you
can also change the connection credentials and synchronization interval.

![Change connection credentials and synchronization interval](testsync.webp)

Use the Advanced Groups Filter to import and synchronize only specific groups, ignoring all other entities.

From the Directory Browser section, you can select the entities to sync.

:::note
You can view only Organizational units (OU) and Groups in the Directory Browser.
:::


![From the Directory Browser section, you can select the entities that need to be synced.](directorybrowser.webp)

After you select the entities, you can save them to sync.

![Synchronization Filters](synchfilters.webp)

## Microsoft Entra ID

You can create and manage connections from the Directory Services, Microsoft Entra ID. From this
section, Endpoint Protector synchronizes the users of Groups from Microsoft Entra ID with the
Endpoint Protector Server. The API platform retrieves group membership recursively.

**Example**

- Group 1 - User 1, User 2, User 3
- Group 2 - Group 1, User 4
- Group 3 - Group 2, User 5

If you select Group 3 for the synchronization operation, Endpoint Protector imports and creates
only Group 3 on the Endpoint Protector Server. It also imports User 5 and adds it as a member of
Group 3. Endpoint Protector parses Group 2 and all subsequent groups, retrieves only the Users, and
doesn't add the actual groups to the server.

After synchronization, the Endpoint Protector Server shows:

- Group 3 - User 5, User 4, User 3, User 2, User 1

### Configure Microsoft Entra ID

#### Create the Application on Microsoft Entra ID

**Step 1 –** Log in to Azure Portal.

**Step 2 –** Go to Microsoft Entra ID.

**Step 3 –** Click App Registrations from the Manage section on the Active Directory menu on the
left side, then on New Registration.

![Create the application on Microsoft Entra ID](appregmsentraid.webp)

**Step 4 –** On the Registration page enter your **Name**.

**Step 5 –** On the Supported account type select **Default Directory**.

:::warning
Don't fill in the Redirect URI field.
:::


**Step 6 –** Click **Register**.

![Create the application on Microsoft Entra ID](appregmsentraidtwo.webp)

**Step 7 –** On the Essentials section save the following information:

- You'll need the Application (client) ID for the Application (client) ID ﬁeld on the Endpoint
  Protector Server
- You'll need the Directory (tenant) ID for the Tenant ID ﬁeld on the Endpoint Protector Server

![Create the Application on Azure Active Directory](testapplication.webp)

#### Create a Secret ID for the Application

Endpoint Protector uses the secret ID as an authentication method to gain access to the
application via Graph API.

**Step 1 –** Click **Certiﬁcates & Secrets** on the side menu from the Manage section.

![Create a Secret ID for the Application](certsecrets.webp)

**Step 2 –** Click **New client secret** on the Certiﬁcates & secrets page.

![Create a Secret ID for the Application](certsecretestwo.webp)

**Step 3 –** Enter a **Description** for the secret ID.

![Create a Secret ID for the Application](certsecretsthree.webp)

**Step 4 –** Click **Add** and **Add a client** secret section.

![Create a Secret ID for the Application](certsecretsfour.webp)

**Step 5 –** Copy the Secret ID value to the clipboard and store it safely, because you'll need it
later.

:::note
When you navigate back, the secret ID is no longer visible.
:::


![Create a Secret ID for the Application](certsecretsfive.webp)

#### Create Users/Groups Using Graph API

**Step 1 –** Click **Home** and then Microsoft Entra ID.

![Create Users/Groups Using Graph API](certsecretsfivesix.webp)

![Azure Home Page](azurehome.webp)

**Step 2 –** Click **Add** from the Default Directory| Overview page

![Default Directory| Overview page](azureadoverview.webp)

**Step 3 –** Click **Add User**.

![Overview Add User ](overviewadduser.webp)

- Select **Create User**.
- Enter the **Username** and select the **Domain**.
- Enter the **Name**.
- Either click **Auto-generate password** or create one on your own.
- Add the **Department**.
- Click **Create**.

![Azure Active Director Create User](azureadnewuser.webp)

**Step 4 –** Repeat Steps 1 and 2, then click **Group**.

- Select group type **security**.
- Enter a **name** for the group.
- Click **No members selected** to add membership.
- Search for the newly created user and click **Select**.

![ Default Directory| New Group](azureadnewgroup.webp)

#### Add Permissions to the Application

Permissions to add to the application:

- Directory.Read.All
- Group.Read.All
- User.Read.All

ensure the created application is open then:

**Step 1 –** Click **API Permissions**.

![Add Permissions to the Application](azureadapipermissionone.webp)

**Step 2 –** Click **Add a Permission**.

![Add Permissions to the Application](azureadapipermissiontwo.webp)

**Step 3 –** Click **Microsoft Graph**.

![Add Permissions to the Application](azureadapipermissionthree.webp)

**Step 4 –** Click **Application Permissions**.

![Add Permissions to the Application](azureadapipermissionfour.webp)

**Step 5 –** Search for each of the required permissions and check it.
(Directory.Read.All, Group.Read.All, User.Read.All)

![Add Permissions to the Application](azureadapipermissionfive.webp)

**Step 6 –** Click **Add Permissions**.

![Add Permissions to the Application](azureadapipermissionsix.webp)

**Step 7 –** Click **Grant admin consent for Default Directory** from the API Permission page.

![Add Permissions to the Application](azureadapipermissionseven.webp)

#### Add Graph Application to Server

**Step 1 –** Open the Endpoint ProtectorServer and navigate to **Directory Services** > **Microsoft Entra ID**.

**Step 2 –** Click **Add** to add an API Consumer. Use one API Consumer for multiple synchronization jobs.

![Add Graph Application to Endpoint Protector Server](azuread.webp)

**Step 3 –** Provide the following details:

- Name
- Description
- Directory (tenant) ID saved earlier on the Tenant ID ﬁeld
- Application (client) ID saved earlier on the Application (Client) ID ﬁeld
- Secret ID saved earlier in the Client Secret Value ﬁeld
- Azure Cloud Environment – select the cloud environment that matches your tenant:
  - **Commercial** (default) – uses `login.microsoftonline.com` and `graph.microsoft.com`
  - **GCC High** – uses `login.microsoftonline.us` and `graph.microsoft.us` (for US government and regulated-industry tenants)

![Add Graph Application to Endpoint Protector Server](azureadtwo.webp)

**Step 4 –** Click **Test** and then **Save**.

![Add Graph Application to Endpoint Protector Server](azureadthree.webp)

#### Create a Synchronization Job on the Server

**Step 1 –** Click **Create Sync Job**.

![Create a Synchronization Job on the Endpoint Protector Server](createsynchjob.webp)

**Step 2 –** Provide Synchronization information:

- Name
- Description
- Select the created API Consumer
- Select Sync Interval

**Step 3 –** Click **Save**.

![Create a Synchronization Job on the Endpoint Protector Server](mapon-premisesusers.webp)

The **Map on-premises users** switch in the Microsoft Entra ID connector controls how Endpoint
Protector retrieves user names in hybrid environments with both a local Active Directory and
Microsoft Entra ID. This switch has two states:

- Unmarked (feature disabled) – Endpoint Protector uses the "userPrincipalName" Azure AD attribute
  to retrieve user names. This attribute is the primary source for user identiﬁcation and account
  mapping.
- Marked (feature enabled) – Endpoint Protector uses the "onPremisesSamAccountName" Azure AD
  attribute to retrieve user names, for accurate synchronization between the local Active
  Directory and Azure AD.

With this feature, Endpoint Protector synchronizes user names without creating duplicate
usernames. Enable or disable the "Map on-premises users" feature based on your
speciﬁc hybrid environment setup and requirements.

:::note
You can configure both Commercial and GCC High environments simultaneously using separate API
Consumer connections. Each connection syncs independently.
:::
