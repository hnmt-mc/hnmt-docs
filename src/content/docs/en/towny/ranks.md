---
title: 🎖️ Rank/Position
description: Rank list of town and country sizes, positions and authorities, how to attach and remove
sidebar:
  order: 7.5
---

Towns and countries have **size ranks** that vary depending on their size.
When entrusting work to a colleague, add a **title**.

This page is based on a production Towny configuration confirmed on December 7, 2026.

## Town rank list

A town's rank is determined by the number of plots it has acquired, not the number of residents.

| Number of plots | Rank of town | Title of town manager | Maintenance cost multiplier |
| --- | --- | --- | --- |
| 0 | Ruins | None | 1.0x |
| 1～3 | Village | Village Chief | 1.0x |
| 4～9 | Village | Village Chief | 1.1x |
| 10〜19 | Town | Mayor | 1.2x |
| 20 or more | Castle town | Castle lord | 1.4x |

Hinomoto Server does not allow outposts at any rank.

The upper limit on the number of plots you can acquire is determined by the number of residents, not your rank.
**256 plots per resident**, with additional slots below added when entering the country.
To calculate the maintenance cost, please see [Daily maintenance cost](../server-settings/#毎日の維持費).

## Nation rank list

A country's rank is determined by the number of inhabitants in the country.

| Number of inhabitants | End of country name | King's title | Addition to town |
| --- | --- | --- | --- |
| 0 to 4 people | Country | Head of country | 10 sections |
| 5-9 people | Coalition | Alliance | 20 sections |
| 10-14 people | Large country | King | 40 sections |
| 15-19 people | Kingdom | Great King | 60 sections |
| 20-29 people | Empire | Emperor | 100 sections |
| 30 or more people | Divine country | Divine emperor | 140 sections |

## How positions work

| Position | Role |
| --- | --- |
| Town residents | Manage your own land, deposit money to the town, chat with the town, etc. |
| Town Mayor `mayor` | Broad management of town and district |
| King `king` | Broad control of the state |
| Additional positions | Placed by the mayor, king, etc., and entrusted with additional operations |

Additional roles are **additional** to the original privileges. You can have more than one.
Town and national positions are separate, and even if they have the same name, they can be assigned different operations.

`mayor` and `king` are not positions given by `rank add`.
For replacement, please see [Town Mayor's Succession] (../town-management/#町長を引き継ぐ) and [King's Succession] (../nations/#名前首都案内の設定).

## Town Office

The person you are attaching is a resident of your town. Enter an alphabetic ID in the command.

| Position | Contents to be delegated | Additional additional authority |
| --- | --- | --- |
| `comayor` | Co-town mayor | Wide-ranging management of the town and district, close to the town mayor. Resident tax exemption |
| `assistant` | Assistant Town Mayor (Vice Mayor) | Acquisition of territory, inviting residents, managing plots, switching the town spawn to public, granting and canceling `vip` and `helper`. Resident tax exemption |
| `builder` | Architecture | Construction and destruction on town-owned land |
| `recruiter` | Recruitment | Invite residents to town |
| `treasurer` | Accounting | View the history of banks in town. Does not include withdrawals |
| `sheriff` | Prison | Check the list of incarceration, release, and prison |
| `helper` | Help | Operating doors, chests, etc. on town land (`switch`) |
| `vip` | — | No additional permissions |
| `donator` | — | No additional permissions |

``Contents to be entrusted'' is a term used for explanation purposes. Use alphabetic IDs for commands.

:::danger[Comayor can move the town's money and land]
`comayor` includes bank withdrawals and territory release. Towns cannot be deleted.
Please only attach it to people you trust.
:::

### Before leaving it to the co-mayor

`comayor` is a wide-ranging position that affects the entire town, such as disbursing funds, releasing territory, and managing residents.
They can also build and operate in towns, and have the power to join and withdraw from nations.

It won't be the mayor himself. The following permissions are excluded:

- Town deletion
- Creation of new towns/nations
- Adding or canceling `comayor` and national `coking`
- Change of town mayor by `/town set mayor`

You may not be able to perform operations that require the mayor to be the mayor himself, even if you have the authority.

Mayor, please do not attach `comayor` to yourself.
The authority to be removed also applies to the town mayor himself, and he will no longer be able to delete a town or replace the town mayor.

:::tip[Choose according to the job you want]
`recruiter` is a good option if you only want to invite to the town, and `builder` is a good option if you want to build on town-owned land.
:::

:::caution[Builder is not a position that allows you to freely edit residents' homes]
`builder` adds construction and destruction on **Town Land**.
There are no management commands or controls for chests or doors.
When helping with a private home, consult with the owner and set up [Land Permits] (../permissions/).
:::

## National office

The people you attach are the residents of the town that belongs to your nation.
Even if you hold a position in town, you will not hold a position in the nation.

| Position | Contents to be delegated | Additional additional authority |
| --- | --- | --- |
| `coking` | Co-King | Broad control of the state, close to the King |
| `assistant` | Assistance | Inviting towns, manipulating alliances and enemies, allocating funds from national banks to towns, granting and canceling `helper` |
| `diplomat` | Diplomacy | Alliance operations. Does not include hostile settings |
| `treasurer` | Accounting | View the history of national banks. Does not include withdrawals |
| `helper` | Help | Adding a town to the nation |

:::danger[Coking can move the nation's money]
`coking` includes bank withdrawals. A country cannot be deleted.
Please choose the person you attach carefully.
:::

### Before leaving it to the co-kings

`coking` is a wide-ranging position that is related to the nation as a whole, including national funds, affiliated towns, and diplomacy.
It won't be the king himself. The following permissions are excluded:

- Delete country
- Creation of new towns/nations
- Granting or canceling town `comayor` and nation `coking`
- Change of town mayor by `/town set mayor`
- Replacement of king by `/nation set king`
- Change of capital by `/nation set capital`

:::caution[Do not confuse town positions with national positions]
`assistant`, `helper`, and `treasurer` are found in both towns and nations.
The target and authority are different, so check which job it is for before attaching it.
:::

:::caution[National funding allocation is not a donation from your own money]
`/nation deposit 金額 町名` transfers funds from a country's bank to a town in the same country.
When depositing your own money into the country, use `/nation deposit 金額` without the town name.
For more information, please see [Bank deposits and withdrawals] (../economy/#入金と出金).
:::

## Person who can be assigned a title

You cannot be assigned the same position as yourself or a higher position. The same goes for removing it.

| Person to attach | Title to be attached |
| --- | --- |
| Town Mayor | All Town Offices |
| `comayor` | Town positions other than `comayor` |
| `assistant` in town | `vip`・`helper` |
| King | All offices of the state |
| `coking` | National positions other than `coking` |
| Nation's `assistant` | Nation's `helper` |

## Check/add/remove job title

```text
/town ranklist
/nation ranklist
```

You can check the position and person in charge. Other towns and nations are named after it.

Town positions are added and removed as follows:

```text
/town rank add プレイヤー名 builder
/town rank remove プレイヤー名 builder
```

The same holds true for national positions.

```text
/nation rank add プレイヤー名 diplomat
/nation rank remove プレイヤー名 diplomat
```

After adding it, check the list to see who is in charge.

## When operations cannot be performed

| Status | Things to check |
| --- | --- |
| No authority to assign a position | Is it the town mayor/king or do you have the authority to entrust that position |
| Cannot specify the partner | If the position is in a town, are they in the same town? If the position is in the country, are they in the same country |
| I can't find the job title | Are you using an alphabetic ID? Also check Tab suggestions |
| I can't build even though it's a helper | Is it `builder` or check the land authority |
| Can be operated even if the post is removed | Are there any other posts or land permits left? |

## Settings and sources

Role privileges are set for each server. The table summarizes the main operations.
Town and national positions are separate from server management staff authority.

- [Towny official: Town and national positions](https://github.com/TownyAdvanced/Towny/wiki/How-Towny-Works#town-and-nation-ranks)
- [Towny Official: Authority Node](https://github.com/TownyAdvanced/Towny/wiki/Towny-Permission-Nodes)
