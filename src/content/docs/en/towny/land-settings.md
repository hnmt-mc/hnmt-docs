---
title: 📐 Land type/group/district
description: Types of plots such as shops and embassies, and how to combine multiple plots
sidebar:
  order: 11
---

In addition to houses, you can organize land according to how the town will be used, such as shopping streets, inns, and fields.
Changing the zoning type requires permission from the owner/town official and may be costly.

## Change land type

Stand in the target area and execute `/plot set 種類`.
For example, press `/plot set shop` to change to the shop area.

| Types | Uses and precautions |
| --- | --- |
| `reset` | Return to normal partition. This is not a command to clear a building |
| `shop` | Lot for shops. Land tax and prices for shops are used |
| `embassy` | Embassy plots that can be owned by out-of-town residents. Different from normal affiliation conditions |
| `arena` | Section for PvP. The handling of battles, friend protection, etc. is different from normal land |
| `wilds` | A section that uses natural blocks, etc. to be set. Check the target on `/towny wildsblocks` |
| `inn` | Inn section related to the use of beds by outside residents. There are respawn setting conditions |
| `jail` | Set the prison area and destination. Check [Prison description] (../jails/) |
| `farm` | Parcel for agriculture. Target block/operation depends on settings |
| `bank` | Section used to restrict banking use. Economy/bank settings required |
| `outpost` | Section for outpost. Outposts cannot be used on Hinomoto Server |

`shop` However, a QuickShop store will not be created automatically.
To create a chest shop, please refer to [Shop Guide] (../../quickshop/shops/).
Parcel types can be added and restricted on the server, so you can also check available candidates using Tab and `/plot set ?`.

| Command | What you can do |
| --- | --- |
| `/plot set name 名前` | Name the parcel |
| `/plot set outpost spawn` | Command to place an outpost spawn. Cannot be used with Hinomoto Server |
| `/plot set minjoindays 日数` | Specify the minimum number of days that a resident who buys land will belong to the town |
| `/plot set maxjoindays 日数` | Specify the maximum number of days that a resident who buys land will belong to the town |
| `/plot set minjoindays clear` | Remove minimum number of days condition |
| `/plot set maxjoindays clear` | Remove maximum number of days condition |

For example, by setting a maximum number of days, you can prepare land for sale for people who have just joined.
Selling the plot and setting the price must be done separately.

## Change the PvP/environment of the section

The format is `/plot toggle 設定名 [on/off]`

| Setting name | What to change |
| --- | --- |
| `pvp` | PvP for that section |
| `fire` | Handling fire |
| `explosion` | Handling explosions |
| `mobs` | Handling of mob appearance |
| `taxed` | Tax status of the parcel. Requires administrative authority to exempt from land tax |

Example: `/plot toggle pvp off`.
Land types such as forced settings for towns and worlds, and arenas may be prioritized.
`/resident toggle pvp`, `fire`, `explosion`, and `mobs` are operations to change **settings on your own property**.
It is not a setting that only makes your character invincible.

## Group parcels

This function treats multiple adjacent lots as if they were one large house.
Used on land that satisfies conditions such as the same town and type.
Run `/plot group add 名前` on the first partition and specify the same name for the other partitions you want to add.

| Command | What you can do |
| --- | --- |
| `/plot group` | View group help and affiliation information for your current location |
| `/plot group add 名前` | Add the current section to the group. Create it if it does not exist. `new` and `create` are also used for the same purpose |
| `/plot group remove` | Remove the current section from the group |
| `/plot group delete` | Disband the group at the current location. Not the removal of the land itself |
| `/plot group rename 新しい名前` | Change group name |
| `/plot group forsale 価格` | Sell the group all at once. Same as `fs` |
| `/plot group notforsale` | Cancel group sale. Same as `nfs` |
| `/plot group set 種類` | Change the group type. Batch changes to `jail` are not possible |
| `/plot group set minjoindays 日数` | Setting group purchase conditions |
| `/plot group set maxjoindays 日数` | Setting group purchase conditions |
| `/plot group toggle 設定名 [on/off]` | Change `pvp`, `fire`, `explosion`, `mobs`, and `taxed` in groups |
| `/plot group set perm …` | Set [Permissions by relationship/operation] (../permissions/) to the group |
| `/plot group perm gui` | Open the group's individual permissions GUI |
| `/plot group perm add プレイヤー名` | Adding individual authority targets |
| `/plot group perm remove プレイヤー名` | Cancel individual authority |
| `/plot group trust add プレイヤー名` | Add people you trust in a group |
| `/plot group trust remove プレイヤー名` | Cancel trust registration |

When you buy land for sale in a group with `/plot claim`, you are purchasing the entire group, not just one plot.
Before selling, evicting, or changing settings, check the group name and number of lots.

In the standard version, the maximum number of days a group can belong to is not reflected as intended, so please set the purchase days condition in **`/plot set minjoindays` and `maxjoindays` of a single section and check the results**.
If you update to the latest version, please check the modification status before using it.

## Divide the town into districts

Districts are a system for classifying sections of a town, such as "residential areas" and "shopping areas."
This is different from group ownership and bulk sales, so simply creating a district will not change the ownership or price.

| Command | What you can do |
| --- | --- |
| `/plot district add 名前` | Add current location to district. If not, create it |
| `/plot district new 名前` | Aliases for creating/adding districts. Same as `create` |
| `/plot district remove` | Remove current location from district |
| `/plot district rename 新しい名前` | Rename the current district |
| `/plot district delete` | Disband the current district |

When using work modes `plotgroup` and `district`, please read [Mode Description](../information/#mode-to-manage-land-while-working) first.

## Clean up the block to be set

`/plot clear` is an operation that removes the set type of block from the partition.
It is not a command to safely initialize all buildings or restore deleted ones.
Please check the target first with `/towny plotclearblocks` and use it only on land where you have authority.
