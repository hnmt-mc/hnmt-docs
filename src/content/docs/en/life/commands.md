---
title: 📋 Command list
description: Commands for movement, conversation, fishing, item ownership records, scoreboard, and guidance.
sidebar:
  order: 7
---

Please open the chat field and enter.
Replace `プレイヤー名` and `名前` with the name of the person or home you want to use. There is no need to enter the Japanese example as is.
You can check suggestions for player names and home names by pressing the Tab key while entering them.

If the table does not fit on the screen on your smartphone, you can check it by moving the table left or right.

:::note[About available functions]
This list is based on the Hinomoto Server player plugin implementation. Available functions vary depending on the installation status, settings, and permissions on the server.
Based on the implementation of hnmt-core 1.92.0 as of December 7, 2026. The town's menu and shops are confirmed as of November 8, 2026.
If you cannot use it, please check the displayed message and contact the administrator if you have any questions.
:::

## Home Spawn

| Command | What you can do |
| --- | --- |
| `/home` | Open the home management screen. Same as `/homes` |
| `/home 名前` | Move to the specified home |
| `/sethome 名前` | Register your current location as home |
| `/spawn` | Return to common spawn |
| `/map` | Open your current location on the web map |

## Moving/charting mackerel

| Command | What you can do |
| --- | --- |
| `/shigen` | Go from Hinomoto Server to Resource Server |
| `/hinomoto` | Return to Hinomoto Server |
| `/lobby` | Go to Lobby |
| `/rental` | Open the [Private World](../shigen/#private-world) menu |

Please see [Home] (../home/) and [Spawn] (../spawn/) for the conditions for canceling registration, purchasing slots, and moving.
You can rename or delete a home from the home management screen.

## Teleport request

| Command | What you can do |
| --- | --- |
| `/tpa プレイヤー名` | Send a request to move to the other party |
| `/tpahere プレイヤー名` | Send a request to call the other party |
| `/tpaccept`・`/tpaccept プレイヤー名` | Approve the received application |
| `/tpdeny`・`/tpdeny プレイヤー名` | Reject the received application |
| `/tpcancel` | Cancel the teleport request/move standby that you sent |

You can check who will be transferred and the expiration date in [Teleport Request] (../tpa/).
Please confirm the other party before approving!

## Individual messages/Ignore settings

| Command | What you can do |
| --- | --- |
| `/msg プレイヤー名 本文` | Send a private message to someone online |
| `/reply 本文` | Reply to the previous individual message |
| `/ignore プレイヤー名` | Register/cancel ignore settings |
| `/ignore list` | View the list of ignore settings |

`/msg` can also be entered as `/m`, `/tell`, `/w`, `/whisper`, and `/reply` can also be entered as `/r`.
It's a short name for the same operation, the usage and permissions remain the same.

You can also specify people who are set to ignore you offline if they have a participation history.
For the conditions for sending and receiving and how to cancel, please see [Individual messages] (../messages/).
TownyChat's town chat etc. are summarized in [Chat Information](../chat/).

## Fishing/Fish Illustrated Book

| Command | What you can do |
| --- | --- |
| `/zukan` | Open your fish encyclopedia |
| `/zukan プレイヤー名` | Open the specified person's fish encyclopedia. If you have a participation history, you can specify it even offline |

The encyclopedia is public, and there is no switching between public and private.
You can also check the ranking based on weight on the details screen.
[Cooler Box] (../../fishing/cooler/) can be opened by right-clicking, and automatic collection can be toggled by pressing Shift+right-click. There are no dedicated commands.
Please see [Starting Fishing] (../../fishing/getting-started/) and [Fish and Illustrated Guide] (../../fishing/zukan/).
Rods and bait are made on the workbench, and cooking is done by right-clicking on the cutting board. There are no dedicated fishing start/cooking commands.

## Flying, Swords, Guns, Food

| Command | What you can do |
| --- | --- |
| `/tfly` | Open the [Flight](../flight/) screen |

[Sword and scabbard] (../blade/), [Matchlock and short barrel] (../gun/), and [Food] (../../fishing/food/) are played with items without using commands.

## Rice production/rice storage

| Command | What you can do |
| --- | --- |
| `/kome` | Open a rice warehouse to exchange polished rice for ryo |

[Rice cultivation, rice polishing, and rice cooking] (../../fishing/rice/) is performed using seedlings, a rice mill, and a cutting board.
For information on the market price and return of rice warehouses, please see [How to use rice warehouses] (../../fishing/kome/).

## Record item owner

Use it after holding the target item in your main hand.

| Command | What you can do |
| --- | --- |
| `/ig create` | Record yourself as the owner of the item in your hand |
| `/ig info` | Check the recorded owner |
| `/ig remove` | Remove the record of the owner you set |

If someone else already has an ownership record, you cannot overwrite it with your name.
Please remove only the records you have added.
If your hand is empty or there are no records, the reason will be displayed.

:::caution[Record of ownership is not protection of item]
Even if names are recorded, there is no function to prevent delivery, use, or loss, or to automatically retrieve lost items.
Please check the storage location and handling of important items by yourself.
:::

## Scoreboard

| Command | What you can do |
| --- | --- |
| `/hnsb` | See the display status of your scoreboard and available operations |
| `/hnsb toggle` | Show/hide the scoreboard on the right |

Your display choices will persist even if you rejoin.
It may not be possible to display in worlds where functions are disabled, collaboration is unavailable, or hidden.

## Tips/Omikuji

| Command | What you can do |
| --- | --- |
| `/tips on` | Resume automatic display of Tips |
| `/tips off` | Stop automatically displaying tips |
| `/tips reset` | Return individually hidden tips |
| `/omikuji` | Draw a fortune once a day and see today's results |
| `/quest` | View the progress of [Daily Request](../quest/) |

If you want to hide only specific Tips, press the Hide button of the displayed Tips.
You can check the display settings and how to play at [Tips] (../tips/) and [Daily Fortune] (../omikuji/).

## Tutorial

Used to display and resume guidance according to actions.
Please see [Tutorial tailored to your actions] (../../start/tutorial/) for details on how to proceed with the buttons and guidance.

| Command | What you can do |
| --- | --- |
| `/tutorial` | Display the current guidance again |
| `/tutorial off` | Stop automatic display of all tutorials |
| `/tutorial on` | Resume automatic display |
| `/tutorial guide` | Open guidebook |

## Menu/Shop in town

| Command | What you can do |
| --- | --- |
| `/machi` | Open [Town Menu](../../towny/menu/). Same for `/townymenu` and `/tm` |
| `/machi find`・`invites`・`create`・`help` | Open town search/invite/creation guide/how to use |
| `/shop` | Select and buy/sell products at [Shop](../shop/) |
| `/sell` | Open the sell box and sell regular items in bulk |

The market price of the shop is different from the QuickShop shop created by the player.

## Search for town/shop commands

- [📋Towny command index](../../towny/reference/) — Participation, construction, town management, state operation
- [📋 List of QuickShop commands](../../quickshop/commands/) — Creating, changing prices, and managing stores

This is a list for players. It does not include spawn registration or reloading settings for administrators only.
