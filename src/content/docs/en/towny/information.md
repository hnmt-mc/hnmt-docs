---
title: 🗺️ Maps, information, and useful displays
description: Command to check Towny map, boundary display, ranking, fares and times
sidebar:
  order: 5
---

If you don't know how far your land extends, try using a map or boundary display!
Please distinguish between operations that only change the display and operations that change the land settings themselves.

## View map of Towny

| Command | What to display |
| --- | --- |
| `/towny map` | View plots around your current location on a chat map |
| `/towny map big` | View a wider chat map |
| `/towny map hud` | Switch the map HUD display. Usage privileges and display method depend on settings |
| `/plot info` | View plot information for your current location. You can also check `/plot perm` |
| `/plot perm hud` | Switch display of current location authority HUD |
| `/town nearby` | Search for towns near your current location |
| `/town plots [町名]` | View a summary of the number of lands in the town, types of land, land for sale, etc. |
| `/town plotgrouplist [町名] [ページ]` | View a list of town division groups |

Chat maps are a separate feature from Minecraft map items and web maps.
Please see the legend for symbols and colors on the map.
Even if the land is nearby, if it is not acquired by the town, the protection will not continue.

## Toggle boundaries and information display

Switch the mode with `/resident toggle 名前`.
You can undo it by using the same command again.

| Name | When to use |
| --- | --- |
| `map` | Display surrounding chat map as you move |
| `plotborder` | Show parcel boundaries |
| `constantplotborder` | Continuously display partition boundaries |
| `townborder` | Check town boundaries |
| `bordertitles` | Switching the title display when passing through the border |
| `ignoreplots` | Suppress notifications when entering a section |
| `ignoreinvites` | Ignore receipt of invitation. If you are waiting for an invitation, cancel it |
| `perm` | Switching the authority information display when moving partitions |
| `bedspawn` | Change how Towny treats bed spawns. Please also check the server information as it relates to respawn settings |
| `ignoreotherchannels` | In TownyChat, suppress ignorable channels other than the one currently selected |

For example, you can check the boundaries with `/resident toggle plotborder` and then decide the area to build.
If it does not appear, please check your permissions, particle drawing settings, and the world you are using.

### Combine multiple display modes

```text
/resident set mode map plotborder
```

The standard version `set mode` inverts each of the listed modes.
This operation does not always replace the specified combination.
If you want to make sure the modes are the same, first remove `/resident set mode clear` and then specify only the ones you need.
You can remove the mode with `/resident set mode clear` and `/resident toggle clear`, and return to the initial mode specified by the server with `reset`.

### Mode to manage land while working

| Name | Effects and conditions |
| --- | --- |
| `townclaim` | Acquire the territory of the town where you moved. Town acquisition authority and cost required |
| `townunclaim` | Release the town's territory at the destination you moved to. Be careful of the route as protection will be removed |
| `plotgroup` | Add to section group as you move. Requires group name and administrative privileges |
| `district` | Add to district as you move. Requires district selection and management privileges |

For example, if you walk with `/resident toggle townclaim` enabled, you may end up acquiring unintended land or incurring costs.
After completing the work, use the same command to release it.
`spy`, `infotool`, and `adminbypass` are for management purposes, so they are not included in the setup procedure for players.

## View information about the entire server

| Command | What you need to know |
| --- | --- |
| `/towny`・`/towny ?` | See Towny help |
| `/towny prices` | Check the fees set for establishment, land acquisition, maintenance, etc. |
| `/towny time` | Check the time until the next daily process, etc. |
| `/towny universe` | See the overall tally for towns, countries, etc. |
| `/towny tree` | View the composition of towns, countries, etc. |
| `/towny version`・`/towny v` | Check the Towny version |
| `/towny top residents [all/town/nation]` | See ranking by number of residents |
| `/towny top land [all/resident/town]` | View ranking of number of owned lands |
| `/towny top balance [all/town/nation]` | View bank balance ranking. Requires economic function |
| `/towny switches` | `switch` Check the blocks managed by privileges |
| `/towny itemuse` | `itemuse` Check the items managed with permissions |
| `/towny allowedblocks` | Check the list of available blocks set for each plot type |
| `/towny wildsblocks` | Check the target block in the `wilds` section |
| `/towny plotclearblocks` | Check the blocks to be removed with `/plot clear` |

For rankings such as `all/town/nation`, choose one.
For example, `/towny top residents town` is the ranking of the number of residents in a town.

## Sort the town/country list

Input examples are `/town list 1 by name`, `/nation list 1 by residents`

| List | Values that can be specified after `by` |
| --- | --- |
| `/town list` | `name`・`residents`・`balance`・`townblocks`・`forsale`・`online`・`open`・`public`・`ruined`・`bankrupt`・`founded`・`upkeep` |
| `/nation list` | `name`・`residents`・`balance`・`towns`・`townblocks`・`online`・`open`・`public`・`founded`・`upkeep` |

`open` is free participation, `public` is public spawn, and `upkeep` is related to maintenance costs.
`ruined` and `bankrupt` represent the ruined/bankrupt state when that function is enabled.
The displayed contents of the list and the information that can be used vary depending on the settings and permissions.
