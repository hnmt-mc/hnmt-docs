---
title: 🛠️ Town management
description: Inviting residents, position, taking over the town mayor, town name and various settings
sidebar:
  order: 7
---

This is a page for operations used by the mayor and town officials.
Even if the job title is the same, the privileges will vary depending on the server settings.
Operations marked ``for mayors'' may also be permitted for the person in charge.

## Invite residents

| Command | What you can do |
| --- | --- |
| `/town add プレイヤー名 [プレイヤー名…]` | Invite to town |
| `/town invite プレイヤー名` | Alternative input method to invite to town |
| `/town add -プレイヤー名` | Cancel invitation to specified person |
| `/town invite sent` | Check the invitation sent from the town |
| `/town invite sent removeall` | Cancel all invitations sent from town |
| `/town invite received [ページ]` | Check the invitation from the nation that has arrived in town |
| `/town invite accept 国家名` | Accept the invitation to join the nation |
| `/town invite deny 国家名` | Decline an invitation to join a nation |
| `/town kick プレイヤー名 [プレイヤー名…]` | Remove residents from town |
| `/town toggle open [on/off]` | Make/restore a town where people can participate without an invitation |

If only `/town invite`, help with invitation will be displayed.
The invited party will respond according to the [Participation Procedures] (../residents/).
You may not be able to send or join due to the maximum number of people, invitation refusal, existing affiliation, etc.

Enabling free participation does not allow anyone to build on all plots.
Let's arrange the town guide, land for sale, and [authority](../permissions/) separately.

## Position and contact

| Command | What you can do |
| --- | --- |
| `/town ranklist [町名]` | View job title and person in charge |
| `/town rank add プレイヤー名 役職名` | Assign positions to town residents |
| `/town rank remove プレイヤー名 役職名` | Remove position |
| `/town say メッセージ` | Send town announcements to town residents |
| `/town mayor ?` | Show help for mayor |
| `/town purge 日数` | Start checking to remove all inactive residents for more than the specified number of days |

The responsibilities and points to note for each position are shown in [Rank/Position] (../ranks/).
Please check the range of `comayor`, `assistant`, `builder`, etc. before entrusting them to them.

:::caution[Before assigning a position, check the operations to be delegated]
Positions may include authority that affects the entire town, such as withdrawal of funds, territory release, and resident management.
Even if the job title is the same, the operations that can be performed differ depending on the server settings.
Please check what you are entrusting and only give it to residents you trust. If you just need help with construction, you can get a land permit.
:::

`/town purge 30` is an input example for "Checking for target users who have not been active for more than 30 days".
Check the list of recipients displayed and confirm that you are the only person you intended before accepting the request.

## Take over as mayor

`/town set mayor プレイヤー名` will take over as mayor.
Make sure that the person you are taking over is affiliated with the town, and share the town's funding and operating policies first.
Your position and authority will also change, so be sure to check the new mayor on `/town` after the handover.

## Organize name and information

| Command | What you can do |
| --- | --- |
| `/town set name 新しい町名` | Change the town name. There are conditions such as usable characters, duplication, change fees, etc. |
| `/town set board メッセージ` | Set the town information |
| `/town set board none` | Delete the guide text. `reset` is returned to the initial value |
| `/town set tag 短縮名` | Set a short name for the town used for chats, etc. The number of characters depends on the settings |
| `/town set tag clear` | Remove short name |
| `/town set title プレイヤー名 [文字列]` | Set the title before the resident's name. Erase by omitting string |
| `/town set surname プレイヤー名 [文字列]` | Set the title that follows the name. Erase by omitting string |
| `/town set mapcolor 色名` | Set the town color used on linked maps, etc. Check the tab for available colors |

For example, you can use `/town set board 初めての方は町長に声をかけてください！` to prepare entrance instructions.
Town names and titles may not be displayed depending on the chat format of another plugin.

## PvP/Environment settings

Use the following format: `/town toggle 設定名 [on/off]`.
If omitted, the current state will be reversed.
To avoid unintended inversions, specify `/town toggle pvp off`.

| Setting name | What to change |
| --- | --- |
| `pvp` | Town PvP settings. Forced world settings, arenas, waiting times, etc. may take priority |
| `fire` | Handling fires in town |
| `explosion` | Handling the town explosion |
| `mobs` | How to handle the appearance of mobs in town |
| `public` | Town spawn public status |
| `open` | Participation accepted without invitation |
| `taxpercent` | Switching fixed amount/rate of resident tax |
| `nationzone` | Treatment of protected areas around the state. When the national zone function is enabled |
| `neutral`・`peaceful` | Switching between neutral states. Another name for the same purpose, terms of use and costs depend on settings |

If your change is rejected, check the reason displayed, such as permissions, town status, nearby players, wait time, etc.
This setting alone cannot change the rules of war plugins other than Towny.

## Outlaw designation

| Command | What you can do |
| --- | --- |
| `/town outlaw add プレイヤー名` | Designate as town outlaw |
| `/town outlaw remove プレイヤー名` | Cancel designation |
| `/town outlawlist [町名]` | See designated residents |

`/town ban add` and `/town ban remove` are alternative names for the same operation.
This is not a ban that will ban you from the entire server.
It is involved in joining the town, dealing with intrusions, imprisonment, etc., and the effects vary depending on the setting.

For changes to taxes and prices, please refer to [Banks, taxes and maintenance fees] (../economy/), for territory, please refer to [Town establishment and territory] (../town-land/), and for prisons, please refer to [Prisons and bail] (../jails/)
