---
title: 🏘️ Get started with Towny
description: We will guide you through the process of finding a town, joining it, and building your own house.
sidebar:
  order: 1
---

Towny is where you can live with friends from the town and create your own town!
Let's start with three things: ``Search for a town,'' ``Participate,'' and ``Discuss land on which to build a house.''
You don't need to remember all the commands.

:::tip[If this is your first time, start from the 3 steps on this page]
First, find a town and talk to the townspeople!
You can read the commands for the mayor and the nation only after you need them.
:::

If you would like to search for a town from the screen, you can also use [`/machi` town menu] (menu/).

## Things to try first

### 1. Find the town you're interested in

Type the following command in the chat field

```text
/town list
```

A list of towns will be displayed.
If you find a town you're interested in, you can check the number of residents, mayor, taxes, etc. on `/town 町名`.
Replace `町名` with the name from the list.

If you don't know the name, you can ask in [General chat] (../life/chat/), "This is my first time! Is there a town where I can participate?"

### 2. Participate in the town

If you are in a town where participation is free, you can participate at `/town join 町名`.
If your town is invitation-only, ask the townspeople to invite you, check the information they receive, and then accept.

Instructions on how to confirm and enter the invitation can be found in [Participation in the town and resident operations] (residents/).
It's a good idea to ask if there are any building rules and taxes before participating!

### 3. Discuss where to build a house

Even if you enter a town, you won't be able to build in every location.
Ask the townspeople to guide you to vacant land.

If you execute `/plot perm` on land, you can check the owner and settings of that parcel.
Land for sale can be purchased for `/plot claim`, but please check the price and land tax before proceeding.

For purchasing steps, please proceed to [Purchase land to build a house on] (plots/)

## Know the words of Towny

| Word | Meaning |
| --- | --- |
| Resident | Player registered in Towny. Including people who are not in town |
| town | a gathering of residents to manage land |
| Mayor | A person who manages a town. Residents with positions can also perform some administrative operations |
| Plot/townblock | Town is the unit in which land is divided. The standard size is 16 blocks wide x 16 blocks high, including height. The size changes depending on the server settings |
| Acquire territory / town claim | To make land that is not yet a town the territory of your town |
| Purchasing land / plot claim | To make a plot for sale in town your own property |
| Wilderness | A place that is not part of the territory of any town. Whether you can use it freely depends on the server rules |
| Nation | A group to which multiple towns belong. Towns participate, not individual players |
| outpost | territory located away from the main town. Cannot be used with Hinomoto Server |

![The relationship between the territory of the town and the division of its inhabitants. Examples of common land, land for sale, and residents' homes in the town](../../../../assets/towny-land.svg)

The diagram is an example to explain how it works.
Just because it belongs to the town, it does not become your personal property.

## Search by what you want to do

| What I want to do | Pages to read |
| --- | --- |
| I want to enter the town/receive an invitation | [Participating in the town and controlling residents](residents/) |
| Want to build a house/sell land | [Purchase and sell land](plots/) |
| I want to build with friends | [Building and operation privileges](permissions/) |
| I want to see the boundaries/open the map | [Map/Information/Useful display](information/) |
| Want to build/expand a town | [Establishing a town and territory](town-land/) |
| I want to delegate a position to a colleague/I want to know the authority | [Rank/Position](ranks/) |
| I want to manage residents and settings as the town mayor | [Town management](town-management/) |
| I want to know about taxes and town money | [Bank/Taxes/Maintenance fees](economy/) |
| Want to join/create a nation | [Participation and management of nation](nations/) |
| I want to set up an alliance/enemy relationship | [National diplomacy](diplomacy/) |
| Want to group lots or create districts | [Land type/group/district](land-settings/) |
| I want to know about prisons and bail | [Prisons and bail](jails/) |
| I want to talk with friends from my town or country | [TownyChat](../life/chat/) |
| An error occurs and I can't proceed | [When you have trouble](troubleshooting/) |
| I want to search by command name | [How to search for commands and their range] (reference/) |

## How to read this guide

Replace `町名`, `プレイヤー名`, `金額`, etc. in the command with the values you want to use.
Square brackets like `[町名]` are "optional parts", and the brackets themselves are not entered.
Enter either one of `on / off`.
The town names listed as examples do not represent actual towns.
Please read the prices posted as Hinomoto Server settings and the examples used to explain operations separately.

This wiki is based on the implementation of **Towny 0.103.2.0**.
We collated the production settings on November 8, 2026, and summarized [establishment costs, maintenance costs, land and movement rules] (server-settings/).
The mayor and king are also treated as players, and their respective operations are listed.
Settings for each server have priority for enabling/disabling functions, costs, waiting times, and role privileges.
If you wish to use a feature that is not available, please contact the administrator and include the displayed message.

You can check the standard version and official materials at [Coverage and sources] (reference/#収録範囲と出典)
