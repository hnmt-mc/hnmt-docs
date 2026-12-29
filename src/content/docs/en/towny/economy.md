---
title: 💰 Bank/Tax/Maintenance Fee
description: Differences between personal money and town/national banks, deposits and withdrawals, tax rate and land price settings
sidebar:
  order: 8
---

The unit of currency is "ryo". For example, to deposit 1,000ryo, enter `1000` in the command without units or commas.

Towny has town and national banks separate from personal holdings.
The money you donate to the town is not your personal deposit.
Please check the usage before making a deposit.

Economy function is enabled in Hinomoto Server.
In the settings confirmed on November 8, 2026, town establishment is **2,500ryo** and nation establishment is **10,000ryo**.
The maintenance cost for a town is **number of plots acquired x 0.5ryo x town level multiplier**, and for the nation it is **30ryo/day**.
Specific examples and price list are summarized in [Hinomoto Server Towny settings] (../server-settings/).
After changing the settings, please also check the `/towny prices` and affiliation information in the game.

## Check the amount first

| Command | What you can check |
| --- | --- |
| `/towny prices` | Setting fees for establishment, acquisition, maintenance, etc. |
| `/town`・`/nation` | Bank, tax status, etc. |
| `/resident tax [プレイヤー名]` | Taxes on residents |
| `/town plots [町名]` | Aggregation by land type and estimated tax revenue |
| `/towny time` | Time until daily processing |
| `/town baltop [町名]` | Ranking of money held by town residents |
| `/nation baltop [国家名]` | Ranking of money held by national residents |
| `/town bankhistory [件数]` | Bank transaction history of the town. View permission required |
| `/nation bankhistory [件数]` | Nation's banking transaction history. View permission required |

You can restrict the visibility of rankings and the positions that can view history in the settings.
If you cannot confirm, please ask the town mayor/king about the amount and purpose.

## Deposit and withdrawal

| Command | Move money |
| --- | --- |
| `/town deposit 金額` | Own money → Bank in your town |
| `/town deposit 金額 町名` | Money you own → Bank in the specified town. Deposit authority to another town may be required |
| `/town withdraw 金額` | Town bank → own money. Town withdrawal authority and withdrawal permission settings required |
| `/nation deposit 金額` | Own money → own country's bank |
| `/nation withdraw 金額` | National bank → own money. National withdrawal authority and withdrawal permission settings are required |
| `/nation deposit 金額 町名` | **National bank → Bank in a designated town of the same country**. Requires national funding authority |

:::caution[The national deposit with the town name is the allocation of funds from the national government]
`/nation deposit 金額 町名` is not a donation from an individual, but an operation to transfer funds from a nation's bank to a town belonging to that nation.
If you want to put your money into the country, please use `/nation deposit 金額` without the town name.
:::

Specify the amount as a positive integer.
For example, `/town deposit 1000` is an example of depositing 1,000ryo to your town.
If you specify `all` instead of `金額`, the entire amount of the integer part that can be transferred from the original account will be eligible.
In particular, please be careful not to use your withdrawal `all` to cover the town's or country's maintenance costs.

It may fail due to insufficient balance, withdrawal prohibition, upper limit, error on the economic plug-in side, etc.
Check the success display and balance, and if the processing result is unclear, check the history and try again.

## Taxes borne by residents and towns

| Tax | Payer → Receiver |
| --- | --- |
| Resident tax | Town residents → Town bank |
| Land tax | Residents who own land → Town bank. There are different settings for normal, shop, and embassy |
| National tax | Towns within the nation → National bank |
| Maintenance costs | Operating costs paid by town or national banks for daily processing, etc. |

Resident tax and land tax may be charged separately.
The percentage tax rate, upper limit, exempt positions, and treatment in cases of inability to pay vary depending on the settings.
If the town's bank balance runs out, it could lead to bankruptcy or the disappearance of the town, so keep checking even after the town is established.

When a town or country is peaceful, you will pay a neutrality maintenance fee every day: **10 ryo per day** for a town and **50 ryo per day** for a nation. The amount does not change with the number of chunks.

## For the mayor: Tax and initial price of land for sale

| Command | Settings |
| --- | --- |
| `/town set taxes 金額または割合` | Resident tax value. Whether it is a fixed amount or a percentage is determined by the state of `taxpercent` |
| `/town toggle taxpercent [on/off]` | Switch resident tax to percentage |
| `/town set taxpercentcap 金額` | Upper limit for percentage taxation |
| `/town set plottax 金額` | Ordinary land tax for privately owned land |
| `/town set shoptax 金額` | Land tax for shop plots |
| `/town set embassytax 金額` | Land tax for embassy plots |
| `/town set plotprice 金額` | Normal initial price when selling a plot |
| `/town set shopprice 金額` | Initial price of shop area |
| `/town set embassyprice 金額` | Initial price of embassy plot |

Even if you change the initial price of the land, do not assume that the prices of individual plots that have already been sold will automatically reach the desired price; please check `/plot perm` and the sale status.
If you have any settings that will change the amount charged to residents, let the townspeople know first.

## For the King: National Tax

| Command | Settings |
| --- | --- |
| `/nation set taxes 金額または割合` | National tax to participating towns |
| `/nation toggle taxpercent [on/off]` | Switching the fixed amount/rate of national tax |
| `/nation set taxpercentcap 金額` | Upper limit of percentage taxation |
| `/nation set conqueredtax 金額` | Tax value for conquered towns. Only if applicable functions are available |

Server settings take precedence over numerical limits and tax targets.
After changing the tax rate, check the result on the town/country information screen.
