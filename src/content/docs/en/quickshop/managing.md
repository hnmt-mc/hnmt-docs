---
title: 🛠️ Shop management and closure
description: Price change, sale and purchase, replenishment, bulk sale, suspension, and deletion operations
sidebar:
  order: 3
---

Even after opening your store, you can adjust prices and inventory.
Check here for replenishment of out-of-stock items and temporary closures!

## Open the admin panel

By default, right-clicking on your store's sign will open the admin panel in chat.
Depending on the settings, the management GUI may open, so select an item on the screen.

You can manage your own store or the store you have permission to manage.
Execute the following command while looking at the chest of the shop you want to change.

## Change price

```text
/qs price 20
```

This is an example of changing the price of the target store to 20.
You can also enter it from the price change in the admin panel.
After making changes, please check the display including the product and trading unit.

:::caution[Fees may apply for price changes]
In addition to the creation cost, there are settings that require a fee every time you change the price.
It's not always free, so check the price before making any changes.
If a minimum/maximum price limit has been set, please enter within that range.
:::

## Switch between sales and purchases

| Command | Shop status | Shop owner's money |
| --- | --- | --- |
| `/qs sell` | Sell items to customers | Receive |
| `/qs buy` | Buy items from customers | Pay |

After switching to purchase, check the chest space and your balance.
Once you switch to selling, put the items you want to sell into the chest.

## Manage inventory and availability

A store that sells products will no longer be able to sell them if they run out of products.
Please put the same item in the chest to replenish it.

The purchase shop will no longer be able to purchase items if the chest is full.
Collect the purchased items and check your balance.

## Change bulk sale quantity

Can be used when the bulk selling function and the necessary permissions are enabled.

```text
/qs size 16
```

This is an example of changing the transaction unit of the target store to 16 items.
**This is not a command to replenish the chest with 16 items. **

:::caution[If you change the quantity, check the price as well]
If you only change the transaction unit, there is a risk of unintended low sales or high price purchases.
Don't think that the unit price will be automatically adjusted to your desired price, so please review the quantity and price.
:::

If this feature is disabled, the command will not work.
Regular stores can also replenish their inventory.

## Name your store

```text
/qs name 木材のお店
```

This name makes it easy to identify your store in transaction records, etc.
If there are restrictions on name length or change fees, please follow the instructions.

## Temporarily closed

```text
/qs freeze
```

This is an operation to stop trading.
Executing the same command again will release the shutdown status.
**If you repeat it, it will switch between stopping and restarting**, so please check the message after execution.

:::tip[When organizing inventory or reviewing prices]
If you want to leave the store open and work on it, closing the store is better than deleting it.
When restarting, it is safe to check the direction of buying and selling, products, and prices!
:::

## Delete store

Please check the target store carefully before proceeding.

```text
/qs remove
```

:::caution[Delete and suspension are different operations]
If you delete it, your shop will no longer be registered. Do not assume that it can be undone.
Whether or not a confirmation operation is required also changes depending on the settings, so do not assume that the confirmation screen will always appear.
If you are unsure about the handling of the product or refunds, please contact the management first.
:::

Even if you decide to destroy and remove a chest, be sure to check its location and what items remain.
If you are managing a shop with someone else, consult with them before starting work.

Confirmation source: [Standard version management command] (https://github.com/QuickShop-Community/QuickShop-Hikari/tree/6.3.0.3/quickshop-bukkit/src/main/java/com/ghostchu/quickshop/command/subcommand) / [Fees settings] (https://github.com/QuickShop-Community/QuickShop-Hikari/blob/6.3.0.3/quickshop-bukkit/src/main/resources/config.yml)
