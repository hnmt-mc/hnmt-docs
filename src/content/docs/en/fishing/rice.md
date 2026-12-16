---
title: 🌾 Growing rice and cooking rice
description: Obtaining seedlings, how to make paddy fields, harvesting rice, rice milling machine recipes and rice cooking.
sidebar:
  order: 3.5
---

Why not try cooking the rice you grew yourself and cooking it with the fish you caught?
Processed in the order of **Seedling → Rice → Rice → Rice**.
Polished rice can also be exchanged for ryo at the rice warehouse (../kome/) without being cooked.

This page aligns with the production configuration and deployment implementation confirmed on November 8, 2026.

## Collect seedlings

When you destroy grass/tall grass, there is a **6% chance** that rice seedlings will appear.
It is a separate lottery from wheat seeds. If you collect grass with scissors or silk touch, no seedlings will appear.

## Make a rice field

1. Plow the soil with a hoe
2. Place water at the same height as the cultivated land and adjacent to either north, south, east, or west
3. Clear the area above the cultivated land and take the rice seedlings and plant them.

:::tip[Place water closer than the wheat field]
You can't plant just because water is a few blocks away.
Water is needed right next to the cultivated land, not at an angle.
If you arrange the ridges and waterways alternately, it will be easier to expand the rice field!
:::

You can harvest it by growing it for **30 minutes** under water.
If the water runs out, the plants will stop growing, so don't fill in the waterways.
Within the town, please use land that you are permitted to cultivate, plant, and harvest.

## Harvest the ripened rice

Harvest ripened rice by **left-click and hold** or **right-click**.
You can receive 1 rice from 1 plant and a seedling with a probability. The seedlings can be used for the next rice planting.
The number of seedlings is not constant and may increase with lucky enchantments.

After harvesting, replant the seedlings.
If you destroy it by left-clicking before it grows, it will return to a seedling, so cut it after it has ripened.

## Make a rice polishing machine

Arrange the following materials on your work surface.
**You can make 1 rice mill with 2 iron ingots, 1 grindstone, 2 smooth stone slabs, and 1 hopper**.

| Left | Center | Right |
| --- | --- | --- |
| Iron ingot | Grindstone | Iron ingot |
| Smooth Stone Slab | Hopper | Smooth Stone Slab |

This recipe is **placement specified**. This is different from the fishing rod and cutting board recipes.
A special rice milling machine will be installed and used. Rice cannot be polished with just a regular whetstone or half block.

### Make rice into rice

1. Right-click on the installed rice milling machine
2. Insert the harvested rice into the input field on the screen.
3. Press **[Mill rice]**, and the rice you put in will be changed to the same number of "rice"
4. Remove the rice to your inventory

Shift+click allows you to add all the rice you have at once.
Wheat, seedlings, and cooked rice cannot be added.

:::caution[Before closing, check if your inventory is free]
When you close the rice mill screen, the contents will be returned to your inventory.
Any excess that doesn't fit will fall at your feet, so make sure to make some space first.
The rice milling machine is not a shared warehouse, but a processing screen for the person operating it.
:::

## Cook rice in the kitchen

1. Hold the polished rice and right-click on the dedicated [Cutting Board] (../cooking/#まな板を用意する)
2. Select **[Cook rice]**
3. Select the number of pieces you want to cook and wait for them to finish cooking.

1 piece of rice becomes 1 piece of rice.
Use the ingredients once they are cooked. If you go back or close the screen halfway through, cooking will be canceled.

If you eat the rice as is, it will restore **3 fullness points (1.5 meat icons) and 2 hidden fullness points**.
It can be eaten with the same long press as regular food, and will not be consumed when you are full. Empty containers will not be returned.
It can also be used for nigiri and rice bowls, so let's move on to [Fish dishes] (../cooking/)!

## When it does not grow well or cannot be processed

| Status | Things to check |
| --- | --- |
| Unable to plant seedlings | Is it arable land, is there water right next to it at the same height, or is there space above it? |
| Rice is not growing | Is there any water left in the canal? Growth stops while there is no water |
| The rice milling machine won't open | Is it a dedicated rice milling machine or do you have permission to use it on the land? |
| Unable to mill rice | Are you using harvested rice instead of seedlings? |
| I can't choose rice in the kitchen | Is there polished rice in my belongings |
| I can't eat rice | Is it not raw "rice" but cooked "rice"? Are you feeling full? |
| It looks like a normal item | Check the [Resource Pack](../resource-pack/) and identify it by name and description |
