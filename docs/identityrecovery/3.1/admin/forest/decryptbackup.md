---
title: "Decrypt a Domain Controller Backup"
description: "Use DecryptBackup.exe to decrypt and decompress a domain controller backup file outside Identity Recovery."
sidebar_position: 20
---

# Decrypt a Domain Controller Backup

DecryptBackup.exe is a command-line tool that decrypts and decompresses a domain controller backup file. Use it to work with a backup file outside Identity Recovery.

Domain controller backups can be encrypted and compressed. You choose these options when you configure backups on the Forest page. See the [Forest Page](/docs/identityrecovery/3.1/admin/forest/forest.md) topic for additional information. An encrypted backup has the `.enc` extension, and a compressed backup has the `.compressed` extension. A backup that uses both has the extensions `.compressed.enc`.

DecryptBackup.exe works on the file extensions:

- `.enc` – The tool decrypts the file with the password you provide
- `.compressed` – The tool decompresses the file

When a file is both compressed and encrypted, the tool decrypts it first and then decompresses it.

## Where to Find DecryptBackup.exe

Identity Recovery installs DecryptBackup.exe in the following folders:

- On the Identity Recovery server – `...\Netwrix\Identity Recovery`
- On a domain controller where you installed the Netwrix Recovery Server Backup agent – `...\Netwrix\Netwrix Recovery Server Backup`

## Decrypt a Backup File

The tool writes its output to the same folder as the backup file.

**Step 1 –** Open a Command Prompt window and run `DecryptBackup.exe` from its installation folder.

**Step 2 –** At the `Specify the backup file to decrypt:` prompt, enter the full path to the backup file. You can enter the path with or without quotation marks, and the path can contain spaces. Press **Enter**.

**Step 3 –** If the file name has the `.enc` extension, the tool prompts `Specify the password used to encrypt the backup file:`. Enter the password you set on the Options page of the Server Backup Configuration wizard. The tool displays an asterisk for each character you type. Press **Enter**.

The tool displays one of these messages:

- `Decryption was successful` – The tool wrote the decrypted file to the same folder, with the `.enc` extension removed.
- `An error occurred decrypting the specified backup file` – The tool deleted the partial output file and stopped. Check the password and try again.

**Step 4 –** If the file name also has the `.compressed` extension, the tool decompresses the file automatically and displays `Decompression was successful`. The tool writes the decompressed file to the same folder, with the `.compressed` extension removed. If the backup was also encrypted, the tool deletes the intermediate decrypted file.

If decompression fails, the tool displays `Decompression was not successful`.

The tool keeps the original `.enc` file, or the original `.compressed` file if the backup wasn't encrypted. The tool names the files it creates in uppercase.

### Example

To decrypt and decompress a backup file that is both compressed and encrypted:

```text
C:\Program Files\Netwrix\Identity Recovery> DecryptBackup.exe
Specify the backup file to decrypt: D:\Backups\<backup-GUID>.vhdx.compressed.enc
Specify the password used to encrypt the backup file: ********
Decryption was successful
Decompression was successful
```

The decrypted and decompressed file is in `D:\Backups`, and `<backup-GUID>.vhdx.compressed.enc` remains in place.
