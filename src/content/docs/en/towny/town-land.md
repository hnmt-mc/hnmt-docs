---
title: 🏘️ Town establishment and territory
description: Steps to create a town, expand territory, transfer, sell and merge
sidebar:
  order: 6
---

If you want to build your own town, consider not only the location you want to build, but also the daily maintenance costs.
Discussing your role with your friends will make it easier to continue building your town!

## Build a town

1. Prepare the establishment fee **2,500ryo** and check the latest amount on `/towny prices`
2. Find a place far enough away from other towns to get it.
3. Enter `/town new 町名` in the area you want to be the center of town.
4. When the cost and confirmation screen appears, read it and follow the instructions.
5. Check the establishment results with `/town` and `/town plots`

`/town create 町名` is the same establishment operation.
You cannot establish a company if you already belong to a town, have a duplicate name, don't have the necessary money, or are in a place where acquisition is prohibited.

After establishment, put operating funds into the [town bank] (../economy/) and proceed with [inviting residents] (../town-management/) and providing guidance on building rules.

:::tip[After creating a town, where do you start? ]
First, check the town information on `/town` and check the operating funds and area of construction.
[Tutorial] (../../start/tutorial/#町を作った後の例) will guide you through this process step by step within the game.
Before making a deposit or acquiring territory, please check the cost and necessary scope before proceeding.
:::

## Expand your territory

Acquiring territory for a town is a different operation than for individuals `/plot claim`.
It is used by the town mayor and other officers who have the authority to acquire it.

| Command | Acquisition range |
| --- | --- |
| `/town claim` | Make the area you are currently in town territory |
| `/town claim auto` | Automatically select the surrounding range that can be acquired |
| `/town claim rect 半径` | Get all rectangular ranges |
| `/town claim circle 半径` | Get a circular range all at once |
| `/town claim fill` | Acquire to fill in the unacquired holes surrounded by territory. There are conditions such as distance and processing limit |
| `/town claim outpost` | Command to retrieve an outpost far from the main body. Cannot be used with Hinomoto Server |

One plot is **16 x 16 blocks**, and the basic number of plots that can be obtained is **256 plots per resident**.
Purchase of additional slots and acquisition of land are currently invalid. Outposts cannot be used on Hinomoto Server. For other conditions, please check [Current settings] (../server-settings/#土地を広げるルール).

For example, run `/town claim` on the new plot and confirm that it is now town territory with `/town here`.
If you buy them all together, the total cost will increase.
Conditions include the number that can be obtained, adjacency to a town, distance to other towns, and world biome restrictions.

## Give up territory

| Command | Release range |
| --- | --- |
| `/town unclaim` | Remove the area you are currently in from the town's territory |
| `/town unclaim rect 半径` | Remove square range |
| `/town unclaim circle 半径` | Remove circular range |
| `/town unclaim all` | Operation to release the entire town territory |

:::caution[If you relinquish your territory, you will no longer be protected by the town]
If you remove the territory, the land will no longer be protected by the town.
Depending on the setting and status, it cannot be canceled for areas such as town center plots and land owned by residents.
On servers with land regeneration settings enabled, buildings may also be affected.
Please read the instructions for cancellation and move any necessary items before proceeding.
:::

## Decide the town center/destination

| Command | What you can do |
| --- | --- |
| `/town set homeblock` | Make the section of your current town the central section of town |
| `/town set spawn` | Set the town spawn to the current location. There are conditions such as being in the central area |
| `/town set outpost` | Command to configure outpost spawn. Cannot be used with Hinomoto Server |
| `/town set spawncost 金額` | Set the transportation fee to the town spawn. Conditions such as price caps apply |
| `/town toggle public [on/off]` | Switch the public status of town spawns used from outside |

`public` is not set to open the town's building authority to everyone.
Even if you make it public, hostility and server movement restrictions will still apply.
Make sure the spawn location has enough floor and head space, and is easy to find even for first-time visitors.

## Transfer plot to neighboring town

At `/town cede plot 町名`, apply to transfer your current plot to another town.
There are conditions such as the location relationship between towns, ownership status, and the number of recipients who can obtain it.
Confirmation and consent from the other party is required, so please discuss the location with the mayors of both parties first.

## Sell/buy whole town

| Command | What you can do |
| --- | --- |
| `/town forsale 価格` | Sell your town. Same as `/town fs 価格` |
| `/town notforsale` | Cancel the sale of the town. Same as `/town nfs` |
| `/town buytown 町名` | Purchase a town that is on sale. Conditions such as affiliation and fees apply |

This is not a purchase or sale of a single parcel, but an operation to take over the management of the town.
Check the town's bank, land, population, and maintenance fees and follow the verification steps provided.

## Merge/delete towns

| Command | What you can do |
| --- | --- |
| `/town merge 相手の町名` | Apply to merge with the other town while keeping your own town. Procedures required by both mayors |
| `/town delete` | Operation to delete your own town. For the mayor |
| `/town reclaim` | Restore the original town in ruins. There are conditions such as ruin function, restoration period, position, cost, etc. |

:::caution[Merge is an operation that combines the town itself]
**The town of the side that executed the command will remain, and the town of the specified opponent will be absorbed. **
For example, if your town is `Sakura` and you execute `/town merge Hinode`, what remains after the other party's consent is `Sakura`. Another town called `Hinode` will not remain.

Before merging, please confirm the following with both mayors.

- **Money**: Merger costs, town bank balance, burden if the other town has debts.
- **Land**: Territory to be inherited, acquisition limit, maintenance cost after merger
- **Resident and title**: New affiliation and title. Residents who are designated as outlaws in remaining towns cannot join that town.
- **Operating rules**: The remaining town's taxes, authority, and state affiliation, and settings to be reviewed after the merger

If there is a merger fee, you will be asked to confirm the amount before applying.
The merger requires approval from the mayor of the other party.
Please read the displayed town name before replying to confirm which town should be integrated into which.
There is no normal command to cancel the merger, so don't accept it as a trial, and only proceed after explaining it to the residents.
:::

:::caution[Deleting a town is different from leaving the town]
`/town delete` deletes the town itself, which affects the protection of other residents and land.
If you only want to leave, please check [Leave town](../residents/#pass-through-town).
Currently, the ruins function is enabled, and reconstruction is set within the time limit of 4 hours to 72 hours after ruining and 500 ryo**.
There are also conditions such as the relationship with the original town and current affiliation, so please do not think that ``even if you delete it, you can always restore it.''
:::

When you receive the confirmation, check the target and use the [Confirm command](../reference/#confirm-and-cancel)
