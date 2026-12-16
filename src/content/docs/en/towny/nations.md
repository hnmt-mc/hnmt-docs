---
title: 🌍 State participation and management
description: Find a nation, join towns, establish a nation, manage offices and capital
sidebar:
  order: 9
---

A nation is a system made up of multiple towns.
Rather than individual residents entering through the town, the town participates in the state.
First, let's talk to your town mayor!

## Check/move to a country

| Command | What you can do |
| --- | --- |
| `/nation` | View information about your country |
| `/nation 国家名` | View information on the specified country |
| `/nation list [ページ]` | View list of countries. To sort, go to [List description] (../information/#町国家一覧を並べ替える) |
| `/nation online [国家名]` | View national residents online |
| `/nation townlist [国家名]` | See participating towns |
| `/nation ranklist [国家名]` | See national positions and people in charge |
| `/nation allylist [国家名]` | See allies |
| `/nation enemylist [国家名]` | View enemy countries |
| `/nation spawn [国家名]` | Move to the nation spawn. Conditions such as publication status, affiliation, authority, fee, etc. apply |
| `/nation townoutposts` | Command to view and move outposts in town. Outposts cannot be used on Hinomoto Server |

`/nation` can also be abbreviated to `/n` or `/nat`.
Even if you belong to a nation, that doesn't mean you can freely build on land in other towns.

## For mayors: Joining/exiting the nation

| Command | What you can do |
| --- | --- |
| `/nation join 国家名` | Join your town to a nation of free participation |
| `/town invite received` | Check the national invitation that has arrived in your town |
| `/town invite accept 国家名` | Accept the invitation to join the nation |
| `/town invite deny 国家名` | Decline invitation to join the nation |
| `/nation leave` | Make your town secede from the nation |

There are conditions for membership, such as a minimum number of residents, distance from the capital, a maximum number of towns in a country, and sanction designations.
Please check the national tax and alliance/hostile relationships before joining.
If the capital town secedes, it may be necessary to take over the capital first.

## Build a nation

The current establishment fee is **10,000ryo**, and the maintenance fee is **30ryo/day**.
In addition to the establishment costs, put operating funds into a national bank.
Other change fees and payment terms can be checked in [Hinomoto Server Towny settings] (../server-settings/).

The town mayor will establish it with `/nation new 国家名`.
`/nation create 国家名` is the same operation.
Please check the establishment costs, required town size, etc. with `/towny prices` and the server information.
After establishment, check the king, capital, and bank on `/nation` and add funds for maintenance costs.

## For royal and national positions: Management of member towns

| Command | What you can do |
| --- | --- |
| `/nation add 町名 [町名…]` | Send an invitation to the town to join the nation |
| `/nation invite 町名` | Another input method to invite a town |
| `/nation invite -町名` | Cancel the invitation to the specified town. Same as `/nation add -町名` |
| `/nation invite sent [ページ]` | Check the invitation you sent |
| `/nation kick 町名 [町名…]` | Remove the specified town from the nation |
| `/nation toggle open [on/off]` | Toggle the state where the mayor can join without an invitation |
| `/nation rank add プレイヤー名 役職名` | Assigning positions to citizens of a nation |
| `/nation rank remove プレイヤー名 役職名` | Remove national positions |
| `/nation say メッセージ` | Send an announcement to the population of the nation |
| `/nation king ?` | View help for kings. Same as `/nation leader ?` |

National offices are different from town posts.
You can check the authority of the nation such as `coking`, `assistant`, `diplomat`, etc. in [Rank/Position] (../ranks/#国家の役職).

## Setting name, capital, and information

| Command | What you can do |
| --- | --- |
| `/nation set name 新しい国家名` | Change country name |
| `/nation set king プレイヤー名` | Take over the king. `set leader` is also used for the same purpose |
| `/nation set capital 町名` | Change the capital. There are conditions such as participating towns |
| `/nation set board メッセージ` | Setting national information |
| `/nation set board none` | Delete the information. `reset` is returned to the initial value |
| `/nation set tag 短縮名` | Setting the country's short name |
| `/nation set tag clear` | Clear short name |
| `/nation set title プレイヤー名 [文字列]` | Set the title before the resident's name. Erase by omitting string |
| `/nation set surname プレイヤー名 [文字列]` | Set the title that follows the name. Erase by omitting string |
| `/nation set mapcolor 色名` | Set the colors used in linked maps, etc. Check the color name on Tab |
| `/nation set spawn` | Make the current location the nation spawn. There are conditions such as being within the capital |
| `/nation set spawncost 金額` | Set the travel fee to the nation spawn |
| `/nation toggle public [on/off]` | Toggle public state of nation spawn |
| `/nation toggle neutral [on/off]` | Switch neutral state. `peaceful` is also used for the same purpose |

A succession of kings also affects a person's relationship with their town or capital.
Please consult with someone who meets the necessary affiliation/position requirements before proceeding.
Neutral features may have costs or other plugin restrictions.

## Merging/Deleting countries

`/nation merge 相手の国家名` is an application to **leave your own country and integrate your opponent's country**.
Confirmation from the other party's king is required.

:::caution[In the case of a merger of nations, the affiliated towns will also be affected]
For example, if your country is `Asahi` and you execute `/nation merge Akatsuki`, what remains after the other party's consent is `Asahi`.
The bank balances and participating towns of the other country will be combined into the remaining country.

Due to distance restrictions from the capital, some towns may not be able to remain in the merged nation.
If target towns are displayed, please consult with each town mayor before accepting.

Check the capital, national taxes, alliances and rivalries of the remaining nations, as well as their positions after the merger.
There is no regular command to cancel a merger. Don't proceed with it between the kings alone; please explain this to the participating towns before proceeding.
:::

:::caution[Do not confuse withdrawal from a state with deletion of a state]
`/nation delete` is the operation to delete your own nation.
Affects national banks and affiliations.
If you just want to take the town out of the state, don't confuse it with `/nation leave` for the mayor.
:::

Deposit/withdrawal/taxes are explained in detail in [Bank/Taxes/Maintenance Fees] (../economy/), and alliances and enemies are explained in [National Diplomacy] (../diplomacy/)
