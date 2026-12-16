---
title: 🏦 Exchange rice for ryo at rice storehouse
description: How to use the kome command, rice input and confirmation, shared market price, handling when returning and holding rice
sidebar:
  order: 3.6
---

The rice you grow can not only be eaten, but also used as income for your daily life.
Take the **polished "rice"** and open the rice storehouse at `/kome`.
Available in Survival.

## Replacement steps

1. Insert the rice you want to exchange into the input field on the screen opened with `/kome`
2. Press **[Confirm]** on the bottom right
3. On the confirmation screen, read the **number of rice, amount received, and unit price after exchange**
4. Press **[Exchange]** to deposit rice and receive ryo.

You can select the current market price from the paper at the bottom left, and the closing operation from the button at the bottom center.
When you return to the confirmation screen, you will return to the input screen while holding the rice.
After replacing it, you will be returned to the empty input screen, so you can continue using it.

Seedlings, rice, and cooked rice cannot be exchanged.
If it is still rice, use the [Rice Milling Machine] (../rice/#精米機を作る) to make it into rice.
There is also no exchange from ryo back to rice.

## Market structure

Market prices are **shared throughout the server**.
If someone exchanges it, it will go down a little, and after some time it will return to the standard amount.

| Item | Current settings (confirmed on November 8, 2026) |
| --- | --- |
| Standard unit price | 1 rice = 1ryo |
| Minimum unit price | 1 piece of rice = 0.75ryo |
| Price decrease | If you exchange a total of 1,000 pieces, the next unit price will be reduced by 0.01ryo |
| Recovery | If there is no exchange, the minimum unit price will return to the standard in 2 hours |
| Daily exchange limit | None |

The time during suspension is included in the recovery and will not exceed the standard 1ryo.
Even if there are further exchanges at the minimum amount, the price drop beyond the minimum limit will not be carried over.

:::note[Even if you exchange all at once, the price drop in between will be reflected]
The amount received is not calculated by "initial unit price x number of pieces", but by summing up the unit price that decreases for each unit of rice.
Even if you exchange 1,000 items from the standard amount, the amount you receive will not be exactly 1,000 ryo.

Deposits must be made to the second decimal place. Smaller fractions will be carried over to your next exchange.
Check the amount you will receive on the confirmation screen before making your decision.
:::

If the amount you receive drops while checking, view the latest amount and check again.
If the amount is the same or increased, you will receive the latest amount at the time of exchange.

## Stop/Get the rice back

If you close before confirming the exchange, the rice you put in will be returned.
Anything that doesn't fit in your belongings will be kept at the rice warehouse and returned the next time you open `/kome`.
Please make room in your belongings before opening.

**Unlike rice milling machines, this machine does not drop rice that does not fit on the ground when the rice store is returned. **
After closing the screen, check your inventory and chat instructions.

## When exchange is not possible

| Display/Status | Action |
| --- | --- |
| Only polished rice can be added | Instead of "rice" or "rice", use special "rice" |
| Can be used in survival mode | Can be used in survival mode |
| Processing | Wait a moment and check the result without hitting repeatedly |
| Rice storehouse is currently unavailable | Please try again after some time and contact the management if it persists |
| The result has been put on hold because the results cannot be confirmed | Check the amount received and what you brought with you, and contact the management with the time of execution |

:::caution[When put on hold, do not repeat the exchange]
If you are unsure whether the deposit or rice transfer has been completed, hold the rice exchange for that person.
To prevent double deposits and duplicate payments, we do not automatically re-deposit or return funds.
Please contact the administration by leaving a chat guide.
:::
