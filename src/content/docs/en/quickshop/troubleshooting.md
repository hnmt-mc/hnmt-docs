---
title: 💡 When you have trouble at the store
description: Items to check when you can't create, buy, sell, or manage a store
sidebar:
  order: 6
---

If you are having trouble operating the chat, first check the reason why you appeared in the chat.
Before you repeat the same operation over and over again, check out the items that apply to you!

## I can't create a shop

1. In survival mode, make sure you have the item you want to sell in your main hand.
2. Check if the target is a chest and it is not already in another shop.
3. Also check the town's land rights to see where you are allowed to create.
4. Check the balance if there is a production fee.
5. Read the displayed reason to see if there are any restrictions on the number of stores, products, or prices.

If the click operation has changed, you can also check the [Creation command] (../creating/#クリックで作れないとき).
If the reason is restrictions on permissions or prohibited products, changing the command does not necessarily mean that you can avoid it.

## Can't buy from the store

| What to check | What to do |
| --- | --- |
| Is the store a "sale" store? | Check to see if you have gone to a purchasing store to buy products |
| Do you have enough money | Review the quantity and amount |
| Is there space in my inventory? | Create space to receive items |
| Is the store in stock? | Reduce the quantity or wait for replenishment |
| Is the store currently closed? | Ask the owner when they plan to reopen |

If there is no response after entering the number, click on the store again and check the quantity when prompted.

## Can't sell to stores

| What to check | What to do |
| --- | --- |
| Is the store a "purchase" store? | If you want to receive money, use a purchase store |
| Do you have the target product | Add the product you want to sell to your inventory |
| Do the product contents match? | Compare the name, durability, enchantment, etc. with the preview |
| Is there space in the store? | Ask the owner to collect it |
| Does the store have enough money? | Check with the owner or find another store |

:::note[Even if it looks the same, it does not mean it is the same product]
The matching method for enchantments, names, durability values, etc. changes depending on the server settings.
Preview to see the differences before you try to modify items to match.
:::

## Can't open admin panel

The standard operation is **Right-click on the store sign**.
If the operation changes depending on the settings, please follow the actual instructions.

Check if it's your store or a store you have administrative rights to.
Even if you are registered as a staff member, you may not be able to make all changes.

If you receive a message saying "You are not viewing the shop" when using a command such as changing the price, please refocus your view on the target chest.

## Cannot be refilled or collected

In addition to QuickShop staff settings, protection settings such as Towny may also be involved.

Please check [Joint Management and Land Rights] (../staff/#土地の権限も確認する) and consult with the owner of the parcel or town representative first.
**It's important not to try to solve this by widely opening up chest privileges for the entire town**.

## Not found in store search

Try using an English item name, like `/qs find diamond`.
Results will vary depending on search distance, number of displayed results, reuse interval, store disclosure range, etc.

Just because a store cannot be found does not mean it has been deleted.
If you know the location, check the local signs.

## I would like to discuss trading

It will be easier to confirm if you include the following information:

- Shop world and coordinates
- Approximate date and time of transaction
- Product, quantity, and displayed amount
- Retailer or purchaser?
- Messages in chat
-Screenshot showing the problem you are having

If you are at your own store, you can also check the history with `/qs history` if you have permission.
Please do not publish images that contain unrelated conversations or personal information.

Confirmation source: [Standard version processing and settings] (https://github.com/QuickShop-Community/QuickShop-Hikari/tree/6.3.0.3/quickshop-bukkit/src/main) / [Official help] (https://quickshop-community.github.io/QuickShop-Hikari-Documents/)
