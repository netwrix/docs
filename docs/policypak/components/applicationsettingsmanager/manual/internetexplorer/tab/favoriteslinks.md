---
title: "Favorites and Links"
description: "Use PolicyPak Application Settings Manager to deliver Internet Explorer favorites, create folders, and add or remove links and feeds for users."
sidebar_position: 70
---

# Favorites and Links

Video: For a quick overview of how to manage Favorites in IE using PolicyPak
Application Settings Manager, see the following video:
[https://www.policypak.com/video/endpointpolicymanager-managing-favorites-in-ie.html](http://www.policypak.com/video/endpointpolicymanager-managing-favorites-in-ie.html).

There are three sections within the PolicyPak Favorites and Links tab:

- Favorites (Links)
- Favorites (Feeds)
- Favorites (Web Slices)

Each section honors a special parameter called `ONDELETE=REMOVE`. If set, it will automatically
remove the entries delivered by PolicyPak Application Settings Manager when the AppSet
entry no longer applies, but it will leave the entries the user has put in place.

## Favorites: Links

Internet Explorer can save favorites for users as shown In the figure shown.

![ie_appset_tab_by_tab_18](/images/policypak/applicationsettings/preconfigured/internetexplorer/tab/ie_appset_tab_by_tab_18.webp)

The figure shown. IE Favorites.

The Favorites (Links) section within the AppSet enables you to do the following:

- Deliver a favorite (shortcut)
- Create a folder (then put a shortcut in that folder)
- Remove a shortcut from a folder
- Add items to the Favorites bar

All favorites are merged with what the user already has. To use this section, specify a favorite in
the following formats (See the figure here).

- To add the page [www.webpage.com](http://www.webpage.com) to the root of the favorites folder:

Displayname, http://www.webpage.com, add

- To add the page [www.webpage.com](http://www.webpage.com) to a new folder (or existing folder)
  named Folder1:

`Displayname, Folder1/http://www.webpage.com, add`

- To remove [www.webpage.com](http://www.webpage.com) from Folder 1 (note that each part must match
  in order to remove it):

`Displayname, Folder1/http://www.webpage.com, remove`

![ie_appset_tab_by_tab_19](/images/policypak/applicationsettings/preconfigured/internetexplorer/tab/ie_appset_tab_by_tab_19.webp)

The figure shown. Configuring IE Favorites.

## Favorites: Feeds and Web Slices

You can manage and deliver IE Feeds. A screenshot of the Feeds tab from IE is shown In the figure shown.

![ie_appset_tab_by_tab_20](/images/policypak/applicationsettings/preconfigured/internetexplorer/tab/ie_appset_tab_by_tab_20.webp)

The figure shown. IE Feeds.

Using the IE AppSet, you can add or remove a feed using the format shown In the figure shown. To do this,
specify a friendlyname, the URL of the XML feed, and an optional icon file. Then specify to add or
remove.

![ie_appset_tab_by_tab_21](/images/policypak/applicationsettings/preconfigured/internetexplorer/tab/ie_appset_tab_by_tab_21.webp)

The figure shown. Configuring IE Feeds with PolicyPak.

To add items to the Favorites bar, use the following format to add lines to the Favorites (Web
Slices) section, as seen In the figure shown. The results are shown on the right side of the figure.

`ONDELETE=REMOVE`

`Links/MSFT NASDAQ, http://quotes.wsj.com/MSFT ?mod=DNH_S_cq#slice,add`

![ie_appset_tab_by_tab_22](/images/policypak/applicationsettings/preconfigured/internetexplorer/tab/ie_appset_tab_by_tab_22.webp)

The figure shown. Adding items to the Favorites bar.



