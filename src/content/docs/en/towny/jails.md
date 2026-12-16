---
title: 🔒 Prison and Bail
description: How to check when you are imprisoned and how the town manages the prison/cell
sidebar:
  order: 12
---

Jail is Towny's incarceration feature.
In the settings confirmed on November 8, 2026, **Bail release and automatic imprisonment of enemies/outlaws are disabled**.
The maximum jail time that can be manually specified is 5 hours.
This is a different mechanism from punishment/BAN under server rules.

## When imprisoned

Check the information regarding your imprisonment at `/resident jail`.
Currently, bail, which can be released by paying money, cannot be used.

If you are unable to cancel, please inform the mayor/administration of the displayed reason and your MCID.
Normal movement to the home or spawn will not necessarily remove the imprisoned state.

## For the mayor/office: Prepare a prison

1. Find a safe location with floor and headroom in a section of your town that you control.
2. Stand at the destination of the prison and execute `/plot set jail`
3. Check the registration result on `/town jail list`
4. If necessary, add more cells or designate the main prison.

| Command | What you can do |
| --- | --- |
| `/plot set jail` | Make the area you are currently in a prison. Position settings are also involved, so stand in a safe place.
| `/plot jailcell add` | Add current location as destination for the prison cell |
| `/plot jailcell remove` | Delete the cell destination that matches your current location. The last room cannot be deleted |
| `/town set primaryjail` | Designate the prison you are currently in as the main prison in town |
| `/town jail list [ページ]` | Check the prison in town |
| `/plot set reset` | Return the prison section to a normal section. Do this after checking the condition of the inmate, etc. |

## Imprisonment and release

Currently, we use the no-bail form.
If you enter only `/town jail`, you can also check the in-game information.

```text
/town jail プレイヤー名 [時間] [牢屋番号] [独房番号]
```

Time is in hours.
For example, `/town jail プレイヤー名 1` is an example of specifying 1 hour.
You must be a resident of your town, be online, be past the beginner protection period, and be able to pay your town's fees.

`/town unjail プレイヤー名` will release you from imprisonment.
Outlaw designation and automatic imprisonment during battle operate under different conditions than manual imprisonment above.
Just because you can use it doesn't mean you can imprison it freely, please follow the rules of the town and server.
