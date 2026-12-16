---
title: 🛍️ Buy/Sell at the shop
description: How to use shop and sell, sale box, market price that changes depending on inventory, difference between QuickShop and Yonegura
sidebar:
  order: 6.5
---

You can use `/shop` and `/sell` when purchasing additional building materials or selling leftover regular items.
**This is a server-side shop used for survival**.
This page is based on the introductory HnmtShopGui 1.17.0 implementation confirmed on November 8, 2026.

## Buy items

1. Open the list of categories with `/shop`
2. Select a category and left-click on the item you want to buy.
3. Adjust the quantity, check the total amount and press **[Buy]**

Items that are displayed as "Only for Sale" cannot be purchased.
If you don't have enough money, reduce the number of purchases or check your balance.
Make sure you have space in your belongings so you can receive it.

## Sell in bulk in the sell box

1. Open the sell box with `/sell`
2. Enter the regular items you want to sell in the input field
3. Check the items to sell and the total amount, then press **[Sell]**

You can also right-click the item `/shop` and open the screen to specify the quantity and sell it.
The sale box is useful when you want to sell multiple types at once.

:::caution[Special items and items with names cannot be sold]
What sells are normal items that are not labeled with names or enchantments, the kind that the shop handles.
Specialized fish, rods, dishes, etc. are not eligible, even if they look similar.
Take your polished rice to the [Rice Storehouse] (../../fishing/kome/) instead of the regular shop.
:::

If you close without confirming your order, the item you put in will be returned to you.
Please empty your belongings before using them and check the items after they are returned.
If you receive a message that your deposit has failed, please check the chat instructions and your inventory/balance before attempting the operation again.

## View inventory and market prices

For items in the shop, current inventory, standard inventory, buying price, selling price, etc. are displayed.
**If there is a lot of inventory, the price will be cheaper, and if there is less, it will be more expensive.** As time passes, the price will get closer to the standard.
Prices are not fixed.

Bulk sales also reflect market fluctuations.
If the market price moves while the screen is open and you are prompted to reconfirm, check the new total amount and press the button again.
The selling price is also displayed in the inventory description, but please check the final transaction amount on the buying and selling screen.

## Which trade should I use?

| What you want to do | Functions to use |
| --- | --- |
| Buy building materials etc. sold by the shop and sell regular items | `/shop`・`/sell` |
| Buy at other players' shops/create your own shop | [QuickShop](../../quickshop/shops/) |
| Exchange the grown and polished rice to ryo | [`/kome`](../../fishing/kome/) |

QuickShop stores trade based on the price determined by the owner and the store's inventory.
The market price for the entire shop on this page does not apply directly to each player's shop.
