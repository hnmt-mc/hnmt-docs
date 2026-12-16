---
title: 🤝 National Diplomacy
description: Differences between applying for an alliance, designating an enemy, and imposing sanctions on a town
sidebar:
  order: 10
---

This is an operation used by the king/official who has diplomatic authority for the country.
Before changing relations, consult with the other country's policies.
Alliances also affect land `ally` rights, chat, and movement conditions.

Before using the Diplomatic Channel, please also check the [Diplomacy Channel Terms of Use](../../rules/diplomacy/).

## Apply for alliance

| Command | What you can do |
| --- | --- |
| `/nation ally add 国家名` | Apply for alliance with a nation |
| `/nation ally add -国家名` | Cancel the submitted alliance request |
| `/nation ally sent [ページ]` | View submitted applications |
| `/nation ally received [ページ]` | View received applications |
| `/nation ally accept 国家名` | Accept alliance request |
| `/nation ally deny 国家名` | Reject alliance request |
| `/nation ally remove 国家名` | Cancel alliance |
| `/nation allylist [国家名]` | Check current alliance |
| `/town allylist [町名]` | View a list of alliances related to the town's nation |

For example, apply with `/nation ally add Hinode`, and if the other party accepts, check the result with `/nation allylist`.
Alliance requests require a response from the other party.
Just making it an alliance will not mean that you will share all the plots, but it will increase the number of operations that are allowed for `ally`, so please check the land settings as well.

## Specify adversarial relationship

| Command | What you can do |
| --- | --- |
| `/nation enemy add 国家名` | Register a country as a hostile |
| `/nation enemy remove 国家名` | Cancel the enemy designation of your own country |
| `/nation enemylist [国家名]` | Check the enemy |
| `/town enemylist [町名]` | View enemies related to the town's nation |

Specifying an enemy is not an operation where both sides have the same settings at the same time.
Even if you cancel the request, the other party's designation may remain.
The rules for starting a war, winning/losing, and occupying the enemy are based on different mechanisms, so we do not advise that a war will start just by registering as an enemy.

## Exclude specific towns from joining the nation

| Command | What you can do |
| --- | --- |
| `/nation sanctiontown add 町名` | Designate the town as subject to national sanctions |
| `/nation sanctiontown remove 町名` | Remove sanctions designation |
| `/nation sanctiontown list [国家名]` | Check the towns subject to sanctions |

Sanctioned towns are restricted from joining the nation.
This is not an operation that bans the entire server or deletes the town's land.
Requires operational privileges for your own country.

## When you cannot apply or change

Please check whether the target country/town exists, whether the same relationship already exists, and whether the application has expired.
Applications may be rejected due to permissions, maximum number of applications, relationship restrictions, additional plug-ins, etc.
Don't hit repeatedly, check the displayed reason and try again.
