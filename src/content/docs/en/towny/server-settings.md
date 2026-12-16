---
title: 📌 Hinomoto Server Towny settings
description: Town and country establishment costs, land expansion, daily maintenance costs and movement rules.
sidebar:
  order: 1.5
---

Before building a town, check the money and land rules.
**Production settings confirmed on November 8, 2026** are summarized.
If the settings change, please prioritize the `/towny prices` and town/country information in the game.

<span id="設立変更にかかるお金"></span>

## 💰 Money required for establishment/change

| Operation | Cost |
| --- | --- |
| 🏘️ Town establishment | **2,500ryo** |
| 👑 Establishment of a nation | **10,000ryo** |
| Acquire 1 piece of town territory | Basic 25ryo. Increases by 2% with each additional acquisition, up to 300ryo per plot |
| Obtaining an outpost | Cannot be used |
| Unlock town territory | No refund of acquisition fee |
| Change of town name | 500ryo |
| Change of country name | 1,000ryo |
| Change national capital | 500ryo |
| Change town map color | 100ryo |
| Change national map color | 200ryo |

It is a good idea to prepare not only the establishment fee but also the bank balance after establishment!
When acquiring territory in bulk, you pay the fees for each plot in total.
There are also fees set for mergers, so please check the [Notes on mergers] (../town-land/#町を合併する削除する) and the information displayed at the time of application.

<span id="土地を広げるルール"></span>

## 🗺️ Rules for expanding your land

| Item | Current settings |
| --- | --- |
| Size of one plot | 16×16 blocks |
| Basic number available | 256 plots per resident (as of December 7, 2026). Additional quotas by country will be added separately |
| Normal territory acquisition | Expand to areas adjacent to town territory |
| Radius to obtain all at once | Maximum 4 |
| Distance to other towns | Judgment based on 3 divisions for territory/center division. There are exceptions for the same nation or alliance |
| Outpost | Unusable |
| Purchasing additional slots | No purchasing slots with current town level settings |
| Seizure and acquisition of land | Invalidity |

Distance and contiguity conditions concern not only the town center but also the surrounding territory.
If you are unable to acquire it, check the reason displayed and see [Procedure for acquiring territory] (../town-land/#領土を広げる).
Half-width numbers cannot be used in town and country names.

<span id="毎日の維持費"></span>

## 🏦 Daily maintenance fee

The town's maintenance cost is **Number of plots acquired x 0.5ryo x Town level multiplier**.
The level of a town is determined by the number of plots acquired, not the number of residents.

| Number of plots to be obtained | Displayed stages | Magnification | Example with the number of plots at this stage |
| --- | --- | --- | --- |
| 1～3 | Village | 1.0 times | 0.5ryo/day for 1 plot |
| 4～9 | Village | 1.1 times | 2.2ryo/day for 4 plots |
| 10～19 | Town | 1.2 times | 6ryo/day for 10 plots |
| 20 or more | Castle town | 1.4 times | 14ryo/day for 20 plots |

For example, if you have 30 plots, `30 × 0.5 × 1.4` is **21ryo/day**.
Lots sold to individuals are also included in the number of lots as long as they are within town territory.

The state maintenance fee is **30ryo/day**.
Resident tax, land tax, and national tax are set by the town mayor and the king separately from this maintenance fee.
If you enable the neutral setting, there will be an additional charge of 10ryo/day for towns and 50ryo/day for nations.

:::caution[Let's not empty the bank]
The town has a bankruptcy mechanism, and the maximum debt is calculated based on 7 days of maintenance costs.
If the limit is reached and the maintenance fee cannot be paid, the town will be deleted.
This does not mean that you can always wait 7 days even if your balance is 0.

A country is set to disappear if it cannot pay maintenance costs. Don't think you have the same reprieve as a town bankruptcy, and put money in the national bank as well.
You can check the time until the next collection `/towny time`, taxes and deposits and withdrawals under [Bank/Taxes/Maintenance Fees](../economy/).
:::

<span id="国家の規模と追加の土地枠"></span>

## 👑 Nation size and additional land quota

A nation's stage is determined by the number of inhabitants in the nation, not by the number of towns it joins.
The next land slot is a bonus for joining towns that belong to a nation.

| Total number of inhabitants in the country | Ending of country name | King's title | Addition to town |
| --- | --- | --- | --- |
| 0 to 4 people | Country | Head of country | 10 sections |
| 5-9 people | Coalition | Alliance | 20 sections |
| 10-14 people | Large country | King | 40 sections |
| 15-19 people | Kingdom | Great King | 60 sections |
| 20-29 people | Empire | Emperor | 100 sections |
| 30 or more people | Divine country | Divine emperor | 140 sections |

The multiplier for town maintenance costs is determined by the number of plots in the town, and the level of the nation is determined by the number of residents, so don't mix them up.

<span id="町のスポーンへ移動する"></span>

## 🧭 Move to town spawn

Towny's spawn moves have a **5 second wait** and are canceled by pending moves or damage.
Although the reuse waiting time in the settings is 0 seconds, conditions such as hostile areas, outlaw restrictions, and public status remain.

| Relationship with destination | Set fee |
| --- | --- |
| My town | Free |
| Towns in the same nation | 5ryo |
| Town of Allies | 10ryo |
| Other open towns | Basic 10ryo. The town's rate setting also applies, with a maximum limit of 10ryo |

This is the movement setting on the Towny side, such as `/town spawn`.
This is a different function from Hinomoto Server's [`/spawn`](../../life/spawn/), [`/home`](../../life/home/), and [Teleport Request](../../life/tpa/).

<span id="町を作った直後の公開保護設定"></span>

## 🛡️ Publication/protection settings immediately after creating a town

A new town begins with the following settings.

- ✉️ **Participation is by invitation only** — Free participation is off
- 🧭 **Spawn is private** — External visibility is off
- 🏘️ **Town land can be used by residents** — Allows building, destruction, item use, and block operations
- 🔒 **Do not allow people from the same nation/alliance/outside** — Initial settings for town-owned land
- 🛡️ **PvP, fire, explosions, and monsters are off**

This is the setting when creating a new file. We do not guarantee the same conditions for existing towns or individual plots.
Land owned by residents is different from town-owned land, so please check the status of the area at [`/plot perm`](../permissions/).

<span id="廃墟になった町の復興"></span>

## 🏚️ Rebuilding a ruined town

Ruins function and reconstruction are valid.
You can try rebuilding **within a period of 4 hours to 72 hours after it becomes a ruin**, and the cost is **500ryo**.
`/town reclaim` also has conditions such as its relationship with its original town and its current affiliation.
This is not a feature that allows anyone to acquire ruins.

Don't use it to try to remove it, check your town's banks and maintenance fees first.
For more information, please see [Notes on deleting and restoring towns] (../town-land/#町を合併する削除する).

<span id="確認した範囲"></span>

## 📋 Confirmed range

Checking the production settings and role settings for Towny 0.103.2.0.
Please check the town information and `/plot perm` for taxes, open status, and individual parcel authority that have changed for each town.
The worlds you can obtain cannot be determined based on these common settings alone, so please follow the in-game instructions for each world.

- [Towny 0.103.2.0 command implementation](https://github.com/TownyAdvanced/Towny/blob/0.103.2.0/Towny/src/main/java/com/palmergames/bukkit/towny/command/TownCommand.java)
