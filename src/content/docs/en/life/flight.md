---
title: 🕊️ Flying in the sky in town
description: How to buy flight time with tfly, where you can fly, and flight settings for towns and districts
sidebar:
  order: 6.8
---

If you buy flight time, you can fly within the town's land. Convenient for building tall buildings!

## How to fly

1. Open the screen with `/tfly`
2. Buy flight time. Please check the price on the screen or `/tfly price`
3. Select "Fly" in the place where you can fly.

| Command | What you can do |
| --- | --- |
| `/tfly` | Open screen |
| `/tfly toggle` | Turn "Fly" on or off |
| `/tfly buy 分` | Buy by specifying the fraction. A confirmation screen will open |
| `/tfly time` | View remaining time |
| `/tfly price` | View price |

There is an upper limit to the remaining time.

## Places to fly

You can fly only on areas of town land where flying is permitted. You can check it from the screen.
Even if you leave it on and leave town, the setting will remain on. When you return to a place where you can fly, you can fly again.
It turns off when you log out or restart.

:::caution[Be careful of the remaining time and location]
The flight will stop when the time runs out or you leave the flying area.
There is a limited amount of time to protect yourself from falling. If you are at a high place, get off early.
:::

## Town and district settings

| Command | Who can use it | What you can do |
| --- | --- | --- |
| `/tfly town all` | Mayor/`assistant` | Make everyone in town able to fly |
| `/tfly town ally` | Mayor/`assistant` | Allows even allies to fly |
| `/tfly town resident` | Mayor/`assistant` | Residents only |
| `/tfly town off` | Mayor/`assistant` | Stop flying in town |
| `/tfly plot on`・`off` | Plot owner/town mayor/`assistant` | Permit/prohibit flight in the current plot |

[Job Title](../../towny/ranks/#town-office) `comayor` will also be able to change this setting from the next update.
Until the update hits the server, it's just the mayor and `assistant`.
