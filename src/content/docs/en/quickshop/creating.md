---
title: 📦 Create your first shop
description: Decide what you want to sell, place the chest, enter the price, and open the shop.
sidebar:
  order: 2
---

Why not start with things you can easily collect, such as wood, stones, or crops from the fields?
First, create one store and get used to restocking and adjusting prices!

:::tip[It is also important to check after making]
After opening, check the price, sales direction, and inventory!
[Tutorial] (../../start/tutorial/#お店を続ける) will guide you in-game about managing the item after it is created and replenishing it when it is sold out.
:::

## Things to prepare

- Item you want to sell
- chest
- Where you can set up your shop
- If a creation fee is set, that amount will be paid.

If using a town lot, please check with the land owner or town representative about the installation location.
Even if you participate in a town, you may not be able to place a chest in every section.

[Land purchase] (../../towny/plots/) and [Building and operation authority] (../../towny/permissions/) are also helpful.

## Create a sales shop

1. Place the chest. Make sure to leave space for signs and walkways around it.
2. **Hold the item you want to sell in your main hand. **
3. In survival mode, left click on that chest.
4. When asked for the price, enter just the numbers in the chat.
5. Confirm the creation completion information and the products and prices displayed on the signboard.
6. Replenish the chest with the same item.

For example, if you send `10` when entering a price, the transaction price for that item will be set to 10ryo.
The unit of currency is "ryo". When entering, please specify only numbers without units or commas.
The range of amounts that can actually be used depends on the server settings.

:::caution[The item in your hand becomes a product]
Before creating, please check the item type, name, and attached effects.
If bulk selling is enabled, the number of items in hand is also related to the transaction unit.
For peace of mind, hold one in your hand at first and check the display after completion!
:::

## When you can't create by clicking

Depending on the creation operation and permissions, you may not be able to create by clicking.
If you can create it with a command, hold the item in your hand and do it while looking at the target chest.

```text
/qs create 10
```

If the target is too far away or is already in another store, it cannot be created.
If the reason for not being able to create is displayed, take a look at [Items to check in case of trouble] (../troubleshooting/#お店を作れない).

## Replenish products

Place the items you want to sell into the shop chest.
Even if the chat says that the product has been created, customers cannot purchase the product if it is not in stock.

Once you have restocked, check the store display to see if it is in stock.
Items that don't match your product may not count as inventory for sale.

## When you want to shop for purchases

While looking at your store, run the following command:

```text
/qs buy
```

**In purchasing, you pay money to buy items from a customer. **
Please prepare your balance and chest space.
Use `/qs sell` to return to sale.

You can check the steps to change the price and buying/selling direction in [Shop Management and Closure] (../managing/).

## Confirmation before opening

- Are the products and prices on track?
- Is the direction of sales and purchases correct?
- Do you have inventory available for sales, and balance and availability for purchases?
- Is the sign easy to see and is it not blocking other people's paths?

We will open when you are ready!
If you have frequently used materials or products that are easy to replenish, it will be easier to continue running your store.

Confirmation source: [Standard version creation command] (https://github.com/QuickShop-Community/QuickShop-Hikari/blob/6.3.0.3/quickshop-bukkit/src/main/java/com/ghostchu/quickshop/command/subcommand/SubCommand_Create.java) / [Official guide for creation and trading] (https://quickshop-community.github.io/QuickShop-Hikari-Documents/docs/modules/shops/shop-basic)
