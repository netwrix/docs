---
title: "Securing Password Policy Enforcer Web"
description: "Learn how to secure Password Policy Enforcer/Web by following Microsoft's web server recommendations and installing an SSL certificate for browser connections."
sidebar_position: 50
---

# Securing Password Policy Enforcer Web

Password Policy Enforcer/Web is designed to operate securely, but you must ensure that the web
server is also secure. Follow Microsoft's recommendations to secure the web server, and always
install and use an SSL certificate if Password Policy Enforcer/Web is used on an unencrypted network.

## Installing and Using an SSL Certificate

Password Policy Enforcer/Web sends passwords to the domain controllers over a secure connection, but
you need to set up SSL (Secure Sockets Layer) encryption for the connection between the web browser
and the web server.

:::warning
Don't use Password Policy Enforcer/Web on a production network without SSL encryption.
:::


You can use a self-signed certificate, but most organizations purchase certificates from a
certificate authority. This is a recurring cost, and you must complete forms for the certificate authority to verify your identity. You can install Password Policy Enforcer/Web on a server that already has an SSL certificate to avoid purchasing another one.

The IIS documentation explains how request, install, and use SSL certificates.

See the following documentation:

- Windows 2012 & 2008

    - See the
      [Configure Server Certificates in IIS 7](https://docs.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc732230(v=ws.10)?redirectedfrom=MSDN)
      Microsoft knowledge base article for additional information.

- Windows 2003

    - Configure Server Certificates in IIS 6.0. See the
      [Certificates (IIS 6.0)](http://www.microsoft.com/technet/prodtechnol/WindowsServer2003/Library/IIS/89c7ef2f-f7d6-483c-8b08-ae0c6584dd4d.mspx)
      Microsoft knowledge base article for additional information.

Ensure that users only access Password Policy Enforcer/Web over an encrypted connection after the
SSL certificate is installed. The URL should start with https://. Web browsers can be redirected to
always use the secure URL.
