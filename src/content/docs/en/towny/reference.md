---
title: 📋 How to search for commands and their range
description: Index to search Towny commands by purpose and role, abbreviation, confirmation operation, official source
sidebar:
  order: 13
---

For first-time users, we recommend reading from [First 3 Steps] (../).
This page can be used as an index when you know the command name and purpose.
You can also use the on-screen search to search for command names and words such as "tax" and "friend."

## For general players

| Command/Function | Page with explanation |
| --- | --- |
| `/town`・`list`・`here`・`online`・`reslist`・`ranklist` | [Search town/resident information](../residents/) |
| `/town join`・`/town leave` | [Participation/withdrawal from the town](../residents/) |
| `/invite list`・`accept`・`deny`, `/accept`・`/deny` | [Reply to invitation](../residents/#find-a-town-and-join) |
| `/town spawn`・`outpost` (cannot be used with Hinomoto Server), `/resident spawn` | [Move to base](../residents/#move-to-town-or-your-base) |
| `/resident`・`list`・`tax`・`plotlist`・`outlawlist`・`set about` | [Resident information and profile](../residents/) |
| `/resident friend add`・`remove`・`list`・`clear` | [Register friend](../residents/#register-a-friend) |
| `/plot claim`・`unclaim`・`forsale`・`notforsale` | [Purchase and sale of land](../plots/) |
| `/plot info`・`perm`・`perm hud`, `/town nearby`・`plots`・`plotgrouplist` | [Map and parcel information](../information/) |
| `/plot set perm`, `/resident set perm` | [Permissions by target and operation](../permissions/) |
| `/plot perm gui`・`add`・`remove`, `/plot trust add`・`remove` | [Individual settings and trust](../permissions/) |
| `/resident toggle`・`set mode` | [Display/Work mode](../information/#toggle-boundaries-and-information-display) |
| `/resident toggle pvp`・`fire`・`explosion`・`mobs` | [Environment settings for your land](../land-settings/#change-the-pvpenvironment-of-the-section) |
| `/towny map`・`prices`・`time`・`top`・`tree`・`universe`・`version` | [Overall information and ranking](../information/) |
| `/towny switches`・`itemuse`・`allowedblocks`・`wildsblocks`・`plotclearblocks` | [Target block/item](../information/#view-information-about-the-entire-server) |
| `/resident jail` | [Imprisonment and bail](../jails/) |
| `/nation`・`list`・`online`・`townlist`・`ranklist`・`allylist`・`enemylist`・`spawn`・`townoutposts` (Cannot be used with Hinomoto Server) | [National information and movement](../nations/) |
| `/town deposit`・`/nation deposit` | [Deposit to bank](../economy/#deposit-and-withdrawal) |

## For mayors and town officials

| Command/Function | Page with explanation |
| --- | --- |
| `/town new`・`create` | [Build a town](../town-land/#build-a-town) |
| `/town claim`・`unclaim`・`cede plot` | [Acquisition and release of territory](../town-land/) |
| `/town set homeblock`・`spawn`・`outpost` (cannot be used with Hinomoto Server)・`spawncost` | [Town center and destination](../town-land/#decide-the-town-centerdestination) |
| `/town forsale`・`notforsale`・`buytown`・`merge`・`delete`・`reclaim` | [Town sales/merger/deletion/reconstruction](../town-land/) |
| `/town add`・`invite`・`kick`・`purge` | [Manage residents and invitations](../town-management/) |
| `/town rank add`・`remove` | [Rank/Position](../ranks/) |
| `/town say`・`mayor`, `set mayor` | [Transfer of position and mayor](../town-management/) |
| `/town set name`・`board`・`tag`・`title`・`surname`・`mapcolor` | [Name and information](../town-management/#organize-name-and-information) |
| `/town toggle` | [PvP/environment and public settings](../town-management/#pvpenvironment-settings) |
| `/town outlaw`・`ban`・`outlawlist` | [Outlaw designation](../town-management/#outlaw-designation) |
| `/town set perm`・`trust`・`trusttown`, `plots 町名 trustlist` | [Town Authority and Trust Registration](../permissions/) |
| `/town withdraw`・`baltop`・`bankhistory` | [Bank management](../economy/) |
| `/town set taxes`・`taxpercentcap`・`plottax`・`shoptax`・`embassytax`・`plotprice`・`shopprice`・`embassyprice` | [Town taxes and prices](../economy/#for-the-mayor-tax-and-initial-price-of-land-for-sale) |
| `/plot evict` | [Release ownership of land](../plots/#mayor-releases-ownership-from-residents) |
| `/plot set`・`toggle`・`clear` | [Parcel type and settings](../land-settings/) |
| `/plot group`・`district` | [Groups and districts](../land-settings/) |
| `/town jail`・`unjail`, `set primaryjail`, `/plot jailcell` | [Prison Management](../jails/) |
| `/nation join`・`leave`, `/town invite received`・`accept`・`deny` | [National joining by town](../nations/#for-mayors-joiningexiting-the-nation) |

Land settings include those available to private owners.
The ownership of the land and the authority of the official will determine whether or not it can be executed.

## For royal/national positions

| Command/Function | Page with explanation |
| --- | --- |
| `/nation new`・`create` | [Establishment of a nation](../nations/#build-a-nation) |
| `/nation add`・`invite`・`kick`・`rank`・`say`・`king`・`leader` | [Participating towns and positions](../nations/#for-royal-and-national-positions-management-of-member-towns) |
| `/nation set king`・`leader`・`capital`・`name`・`board`・`tag`・`title`・`surname`・`mapcolor`・`spawn`・`spawncost` | [Country name/capital/information](../nations/#setting-name-capital-and-information) |
| `/nation toggle neutral`・`peaceful`・`public`・`open` | [State of the nation](../nations/) |
| `/nation withdraw`・`deposit 金額 町名`・`baltop`・`bankhistory` | [National Bank](../economy/) |
| `/nation set taxes`・`conqueredtax`・`taxpercentcap`, `toggle taxpercent` | [National tax](../economy/#for-the-king-national-tax) |
| `/nation ally`・`enemy`・`sanctiontown`, `/town allylist`・`enemylist` | [Diplomacy and Sanctions](../diplomacy/) |
| `/nation merge`・`delete` | [Merger and deletion of nations](../nations/#mergingdeleting-countries) |

## Confirm and cancel

| Command | Usage |
| --- | --- |
| `/confirm` | Accept the operation confirmation you are currently receiving |
| `/cancel` | Cancel current operation confirmation |

Use only when prompted for confirmation.
Please read the scope, cost, and impact and respond within the expiry date of the confirmation.
Some operations may be performed without confirmation, so **not all dangerous operations will prompt you**.

`/accept` and `/deny` are replies to the invitation, and `/confirm` and `/cancel` are confirmations of the operation.
Each command name can be changed in the settings, so give priority to the buttons and input guidance displayed by the server.

## Help and abbreviations

| Basic commands | Standard abbreviations and aliases |
| --- | --- |
| `/town` | `/t` |
| `/nation` | `/n`・`/nat` |
| `/resident` | `/res`・`/p`・`/player` |
| `/invite` | `/invites` |
| `forsale` | `fs` |
| `notforsale` | `nfs` |
| `new` | `create`. For groups and districts, `add` also serves as the creator |

`/town ?`, `/nation ?`, `/resident ?`, and `/plot ?` can open the respective help.
`?` can also be used in many subordinate commands.
If the abbreviation conflicts with another plugin, use the longer name.

## Coverage and sources

**Based on: Towny 0.103.2.0 / Production configuration confirmation: November 8, 2026**

Contains Towny commands related to general players, land owners, town mayors/town positions, and king/national positions.
All combinations of permission settings and `on/off` are grouped together as a common input format.
Hinomoto Server's fees, land, and travel conditions are summarized in [Current settings] (../server-settings/).
Capturing and acquiring invalid land and purchasing additional space are excluded from the list of available commands.

- [Official stable release](https://github.com/TownyAdvanced/Towny/releases/tag/0.103.2.0)
- [Standard version command implementation] (https://github.com/TownyAdvanced/Towny/tree/db92beace5fc73a14a3484facbdcbe945f6c4691/Towny/src/main/java/com/palmergames/bukkit/towny/command) — Match TownCommand, NationCommand, ResidentCommand, PlotCommand, TownyCommand, InviteCommand, confirmation command
- [Standard version help definition](https://github.com/TownyAdvanced/Towny/blob/db92beace5fc73a14a3484facbdcbe945f6c4691/Towny/src/main/java/com/palmergames/bukkit/towny/command/HelpMenu.java)
- [Standard version display/work mode](https://github.com/TownyAdvanced/Towny/blob/db92beace5fc73a14a3484facbdcbe945f6c4691/Towny/src/main/java/com/palmergames/bukkit/towny/object/resident/mode/ResidentModeHandler.java)
- [Standard version authority/alias](https://github.com/TownyAdvanced/Towny/blob/db92beace5fc73a14a3484facbdcbe945f6c4691/Towny/src/main/resources/plugin.yml)
- [Official Command Wiki](https://github.com/TownyAdvanced/Towny/wiki/Towny-Commands) — For simultaneous reading. Old notations that differ from the standard version are adapted to the implementation in this guide.

`/townyadmin`/`/townyworld`, monitoring and management avoidance modes, and console-only operations are not applicable.
TownyChat operations for general players are divided into [Chat Guide] (../../life/chat/).
Commands for other plugins that add war, resources, taxation, etc. will be handled separately after their installation has been confirmed.

When updating Towny, check `/towny version` with the release version, check the format, cost, and scope of changed commands before updating the article.
