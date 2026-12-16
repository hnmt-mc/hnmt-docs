---
title: 🛍️ Shopping and selling items
description: How to distinguish between sales and purchases, confirm products, specify quantities, and check transaction results
sidebar:
  order: 1
---

When you find what you want, first check the signboard and the product!
Information will be displayed before the transaction, whether you are buying at a retail store or selling at a purchasing store.

## Distinguish between sales and purchases

| Types of stores | What you give | What you receive |
| --- | --- | --- |
| Selling | Money | Items |
| Purchase | Items | Money |

**If you want to exchange items for money, look for a "purchase" store**.
"Sell" doesn't mean you sell.

## Check the product

1. Left-click on the shop sign or chest.
2. Check the product, price, and transaction unit displayed in the information.
3. If a product preview is available, check it by hovering over the name or pressing the preview button.

Also take a look at the equipment's enchantments, durability, and named items.
Even if the item appears to be the same type, it may not match what the store accepts.

:::caution[Please check the transaction unit when selling in bulk]
There are stores that sell one item at a time, and stores that sell multiple items as a set.
Don't make a decision based on the price alone, check **how many pieces are included for that price**.
Regardless of whether the quantity input refers to the number of pieces or the number of sets, give priority to the displayed guidance.
:::

## Buying/selling procedure

1. Open the product information.
2. Check whether the item is for sale or purchase, and whether the price matches the item.
3. When asked for the quantity via chat, follow the instructions and enter the number.
4. Check the transaction result message and changes in your inventory and balance.

Depending on your settings, a trading GUI will open instead of chat input.
In that case, please check the quantity and amount on the screen before proceeding.
Do not press the same button repeatedly without knowing the operation.

### When buying from a store

Check your money and availability in your inventory.
If the store doesn't have enough stock, you won't be able to buy that quantity.

### When selling to a store

Add the items you want to sell to your inventory.
The store also needs money to buy and space to store the products.

:::tip[If it does not sell, check not only the type but also the content]
Even if you have a product, it may not sell if it has a different effect or name.
It's easier to find the cause by comparing the preview with the item you have!
:::

## Search store by product name

If you can use search, you can use the following command to find shops that sell diamonds.

```text
/qs find diamond
```

It is easier to input using English item IDs.
Specify cobblestone as `cobblestone` and iron ingot as `iron_ingot`.

The search range, number of results, and interval until reuse change depending on the settings.
Even if there are no search results, it does not mean that the product is not available on the server.

## If you can't trade

You can check the stock, balance, inventory, and product matching in [When you have a problem at the store] (../troubleshooting/).
When making a consultation, it will be easier to understand if you write down the location of the store and the message displayed.

Confirmation source: [Standard version transaction/search processing] (https://github.com/QuickShop-Community/QuickShop-Hikari/tree/6.3.0.3/quickshop-bukkit/src/main/java/com/ghostchu/quickshop) / [Product preview] (https://quickshop-community.github.io/QuickShop-Hikari-Documents/docs/modules/shops/shop-basic)
