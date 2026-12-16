---
title: 🔐 Building and operating privileges
description: How to build with friends, and differences in permissions, trust, and individual settings for each target/operation
sidebar:
  order: 4
---

You can decide what operations you can do for each piece of land, such as ``I want to build a house with my friends'' or ``I want to be able to tour it but not destroy it.''
First, use `/plot perm` on the plot you are currently in to check the owner and settings.

:::note[Land permission and town office are two different things]
Land rights determine who can build or operate on a particular site.
Town positions are related to "who can use administrative commands, such as inviting residents and changing town settings."
If you just want to build with your friends, set up permissions for the land instead of handing over the town manager.

When assigning a title such as `builder`, please also check the difference between town-owned land and privately-owned land in [Rank/Title] (../ranks/).
:::

:::note[Settings immediately after creating a town]
Residents are allowed to build, destroy, use items, and manipulate blocks on town land in new towns.
This is the default setting that does not allow people from the same country, alliance, or outside the country (as confirmed on November 8, 2026).
Be sure to check `/plot perm` at existing towns and private properties, as they may have changed.
:::

## Which land to change

| Start of command | Range to change |
| --- | --- |
| `/plot set perm` | The section you are currently standing on. If you are part of a group, follow the instructions for group commands |
| `/plot group set perm` | Entire group of the section you are currently in |
| `/resident set perm` | Settings to collectively manage permissions for your property. It’s not just a one-plot operation |
| `/town set perm` | Town authority settings. This relates to town-owned land and land that inherits the setting, and is distinguished from land that has been changed individually.

:::caution[Before expanding the town-wide permit]
`/town set perm` is not an operation that changes just the one section that is currently standing.
It also affects town-owned land and plots that inherit town settings. Individually designated land is treated differently.

If you want to build a house with your friends, use `/plot set perm` or individual authority on that land.
After making changes, check `/plot perm` to see who has been granted what.
:::

## Who is allowed what?

| Target | Meaning |
| --- | --- |
| `friend` | Residents who are on privately owned land and whose owner is registered as a friend |
| `resident` | For town-owned land, residents of that town. Distinguish from friend frame for private property |
| `town` | For privately owned land, residents of the same town as the owner |
| `nation` | On town-owned land, residents of the same country |
| `ally` | Residents belonging to allied countries |
| `outsider` | Outside residents who do not fit into the above relationship |

The meaning of the target changes depending on the type of ownership of the land.
`resident / nation / ally / outsider` is used for town-owned land, and `friend / town / ally / outsider` is used for privately owned land.
Including the handling of `nation` and alliances, finally check the relationships and status displayed in `/plot perm`.

| Operation | Meaning |
| --- | --- |
| `build` | Place block |
| `destroy` | Break blocks |
| `switch` | Operate blocks to be set, such as doors, buttons, chests, etc. |
| `itemuse` | Use items to be configured, such as buckets |

Chest protection and special block handling are also affected by other plugins and server settings.
This does not mean that all operations will be possible if you allow the switch.

:::caution[Limit permissions to outsiders to necessary operations]
If you allow `outsider`, not only your friends in town, but also people from outside will be able to perform the operations you set.
For example, `build` and `destroy` are involved in the installation and destruction, and `switch` is involved in the operation of the chests and doors to be set.
If you're just giving them a tour, there's no need to give them permission to build or even operate the chests.
:::

## Input format and specific examples

| Input format | Change details |
| --- | --- |
| `/plot set perm 対象 操作 on` | Specify one target and operation to allow |
| `/plot set perm 対象 操作 off` | Prohibit the specified combination |
| `/plot set perm 対象 on` | Allow multiple operations on the target at once |
| `/plot set perm 操作 off` | Prohibit the operation for each target at once |
| `/plot set perm off` | Prohibiting a wide range of operating privileges all at once |
| `/plot set perm reset` | Private land is returned to the owner, and town-owned land is returned to the town setting |

For example, if you want to only allow your friends to place and destroy blocks in your home, set them in the following order:

```text
/resident friend add プレイヤー名
/plot set perm friend build on
/plot set perm friend destroy on
/plot perm
```

Replace `プレイヤー名` with the MCID (Minecraft player name) of the person you are playing with.
The settings for friends are also used in other lands, so be sure to check the range as well.
If you don't want to allow the other person everything, you can use the following individual settings.

The above format can also be used with `/resident set perm`, `/town set perm`, and `/plot group set perm` by changing the target range.

:::caution[reset is not a command that cancels the previous operation]
`/town set perm reset` is an operation to align town-owned land and `/resident set perm reset` is to align your own land to the settings of each owner.
Permissions that were changed for each plot will also be affected, so please check if there are any plots of land that you want to keep the previous settings.
:::

## Set only for specific people

| Command | What you can do |
| --- | --- |
| `/plot perm gui` | Open the authority GUI for the section you are currently in |
| `/plot perm add プレイヤー名` | Add individual settings for that person. After adding, check and adjust the contents using the GUI |
| `/plot perm remove プレイヤー名` | Delete that person's individual settings |
| `/plot group perm gui` | Open group permissions GUI |
| `/plot group perm add プレイヤー名` | Add individual settings to a group |
| `/plot group perm remove プレイヤー名` | Deleting individual settings from a group |

Individual settings are an exception to the general relationship settings.
After cancellation, the normal settings for each relationship will be applied, so it is not "remove=always prohibit all operations".

## Allow broadly with trust

| Command | Change range |
| --- | --- |
| `/plot trust add プレイヤー名` | Trust the person in your current area |
| `/plot trust remove プレイヤー名` | Remove trust registration of partition |
| `/plot group trust add プレイヤー名` | Trust throughout the group |
| `/plot group trust remove プレイヤー名` | Remove group trust registration |
| `/town trust add プレイヤー名` | Add to town trust registration. Town management authority required |
| `/town trust remove プレイヤー名` | Remove town trust registration |
| `/town trust list` | View the town's trust registration |
| `/town trusttown add 町名` | Trust the specified town on a town-by-town basis |
| `/town trusttown remove 町名` | Remove town-based trust registration |
| `/town trusttown list` | See a town you trust |
| `/town plots 町名 trustlist [プレイヤー名] [ページ]` | Check the trust registration of lots in the town |

:::caution [Trust only those you can trust]
`trust` leads to wide-ranging permits such as construction.
In particular, `/town trusttown` is a setting to trust the residents of the specified town on a town-by-town basis.
If you only need one person to help, avoid using town-based trust registration and focus on the people, land, and operations you need.

The town's trust is related to the scope of management, including town-owned land, and is not an operation that grants the town manager a position that uses management commands.
:::

## If you can't use it even after setting it

Check whether you are on your own land, a group's land, or a wilderness area.
Conditions such as PvP forced on the town/world side or other protection plugins cannot be canceled with this command alone.
It will be easier to investigate if you tell the mayor the owner's screen and the MCID, operation, and location of the person who cannot operate it.
