---
title: 📋 Shop command list
description: Search QuickShop-Hikari's transaction, creation, management, staff, and ownership change commands by usage
sidebar:
  order: 5
---

Use this when you forget the command to enter!
Creating your first store is easy to understand if you follow the [Creation Steps] (../creating/).

## How to read commands

This guide is described by the abbreviation `/qs`.
The same operations can be performed with `/quickshop` in the standard settings.

For `金額`, `個数`, and `MCID`, instead of entering those characters, replace them with the values ​​you want to set.
Replace `Alex` in the example with the other party's MCID.

:::note[Execute management commands by looking at the target store]
When changing the price, direction of buying and selling, staff, etc., operate while looking at the chest of the target shop.
Please also check the message and display after execution to avoid changing the neighboring shop.
Even if you are the owner, some functions may not be available depending on your permissions or settings.
:::

## Check/Create

| Command | Usage/input example |
| --- | --- |
| `/qs help` | Check available commands |
| `/qs find 商品名` | Search for a store. Example: `/qs find diamond` |
| `/qs info` | Check information about the store you are viewing |
| `/qs create 金額` | Create a store in the chest you are looking at with the item in your hand. Example: `/qs create 10` |

Searching is explained in detail in [Shopping Guide] (../trading/#商品名でお店を探す), and creation is explained in [Creating your first store] (../creating/).

## Change prices, sales, and products

| Command | Operation |
| --- | --- |
| `/qs price 金額` | Change price. Example: `/qs price 20` |
| `/qs sell` | Change to a store that sells products to customers |
| `/qs buy` | Changed to a purchasing store where customers buy items |
| `/qs freeze` | Switch between closure and reopening |
| `/qs size 個数` | Change the transaction unit for bulk sales. Only if the feature is enabled. Example: `/qs size 16` |
| `/qs item` | Change the product to the item you have in hand |
| `/qs name 名前` | Name your store. Example: `/qs name 木材のお店` |
| `/qs toggledisplay` | Switch product display display |

:::caution[Check stock and price after changing product or quantity]
`/qs item` is an operation to change the type of product, not replenishment.
Make sure your current inventory matches your new product.
If you change the trading unit in `/qs size`, please review the price.
:::

Fees for price changes, etc., and points to note regarding closure/reopening are summarized in [Shop Management and Closure] (../managing/).

## Manage your staff

| Command | Operation |
| --- | --- |
| `/qs staff add MCID` | Add staff for that store |
| `/qs staff del MCID` | One person will be removed from the store's staff |
| `/qs staff list` | Check the staff list |
| `/qs staff clear` | Cancel all staff at that store |

Please read [Notes on joint management] (../staff/#お店のスタッフを追加する) before registering.
This is not a command to set up the server's operating staff.

## View transaction history

| Command | Operation |
| --- | --- |
| `/qs history` | Display transaction history of the store you are viewing |
| `/qs history owned` | Display transaction history of stores you own |
| `/qs history accessible` | Display transaction history for stores you have permission to view history |

The scope of use and the records that remain will vary depending on your permissions and storage settings.
If you cannot see your history, please write down the information in [When you have a problem] (../troubleshooting/#取引について相談したい) and contact the administration.

## Change/delete owner

| Command | Operation |
| --- | --- |
| `/qs transferownership MCID` | Apply to take over the store you are viewing |
| `/qs transferownership accept` | Approve the received transfer request |
| `/qs transferownership reject` | Reject the received transfer request |
| `/qs remove` | Delete the registration of the shop you are viewing |

:::caution[Before operation, check the target and remaining items]
To change the owner, please check [Transfer Procedures] (../staff/#お店の持ち主を変更する), and to delete, please check [Removal Notes] (../managing/#お店を削除する).
If you only want to temporarily stop trading, you can close your business using `/qs freeze`.
:::

## Scope of this list

This page lists operations commonly used by general players when using and operating a store.
Management commands for operation only and commands for add-ons whose installation has not been confirmed are not included.

Confirmation source: [Standard version command registration] (https://github.com/QuickShop-Community/QuickShop-Hikari/blob/6.3.0.3/quickshop-bukkit/src/main/java/com/ghostchu/quickshop/command/SimpleCommandManager.java) / [Processing of each command] (https://github.com/QuickShop-Community/QuickShop-Hikari/tree/6.3.0.3/quickshop-bukkit/src/main/java/com/ghostchu/quickshop/command/subcommand)
