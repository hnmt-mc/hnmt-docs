---
title: 🏡 Land purchase and sale
description: How to find a plot to build a house, purchase, sell, release ownership and specify range
sidebar:
  order: 3
---

Once in town, start looking for land to build your home!
If you ask the town mayor or someone who will guide you, they will tell you which plots are vacant.

:::note[Joining a town and owning land are two different things]
Even if you join a town, you won't be able to freely build on every plot.
Check with the townspeople to find out which land you can use, and find out the owner and price at `/plot perm`.
:::

## Until you buy the land

1. Stand on the guided land
2. Check the town name, owner, sale status and price at `/plot perm`
3. Check the tax on the land from `/resident tax` or the town guide.
4. If you are satisfied, execute `/plot claim`
5. Open `/plot perm` again and confirm that you are now the owner.

Land that is not for sale is usually not available for purchase.
If you are not affiliated with a town, you will not be able to purchase a general plot, and you may be asked to confirm your membership with a free-for-all town.
Embassy plots held by out-of-towners are treated separately.

## Purchase/Sell/Cancellation of ownership

| Command | Meaning |
| --- | --- |
| `/plot claim` | Purchase the plot currently on sale |
| `/plot claim auto` | Automatically select plots that can be acquired around the current location. Since you will be purchasing in bulk, we recommend purchasing a single plot at first |
| `/plot claim rect 半径` | Purchase a rectangular area of land in bulk |
| `/plot claim circle 半径` | Purchase a circular area of land for sale in bulk |
| `/plot forsale [価格]` | Sell plots that you can manage. If omitted, the price for each land type in town will be used |
| `/plot notforsale` | Cancel the sale of the current plot |
| `/plot unclaim` | Let go of personal ownership of your current plot. Remains in town territory |
| `/plot unclaim rect 半径` | Let go of personal possessions within a square area |
| `/plot unclaim circle 半径` | Letting go of personal ownership in a circular area |

The abbreviation for sale is `/plot fs` and for cancellation of sale is `/plot nfs`.
For example, `/plot fs 500` is an example input to sell at a price of 500.
**Canceling the sale does not mean you are giving up the land**.

:::caution[Before letting go, check how your house and belongings will be handled]
`unclaim` is not a "refund of purchase price".
Don't assume a refund or building protection will last, check your town's rules before letting it go.
:::

## Sell in bulk

```text
/plot forsale 500 within rect 1
/plot notforsale rect 1
```

The first line is an example of selling a surrounding rectangular range at a price of 500, and the following is an example of canceling offers within the range.
**`within` is required to specify the range when selling.**
If it is circular, replace `rect` with `circle`.
It may not be possible to process plots that do not meet the conditions of the owner or position, or plots that are grouped together.

The radius is specified in terms of Towny parcels, not blocks.
The range changes depending on the server's partition size and circle/square selection method, so check the position with [Boundary display] (../information/#境界と情報表示を切り替える) and operate one partition at a time until you get used to it.

## Mayor releases ownership from residents

| Command | Meaning |
| --- | --- |
| `/plot evict` | Remove the individual owner from the current plot. Town management authority required |
| `/plot evict forsale` | Remove owner and sell single parcel again |

For group land, dispossession extends to the entire group.
In the standard version, the resale designation of `forsale` for a group is not the same process as for a single plot, so please check and set the sale status in `/plot group forsale 価格` after canceling.

## When you can't buy or build something

| Display and status | Things to check |
| --- | --- |
| I can't find a lot for sale | Is the place for sale or is it on the correct lot |
| Not enough money | Purchase price. For multiple plots or groups, check the total amount |
| You have reached your ownership limit | Check your current land ownership on `/resident plotlist` |
| The number of days since joining the town does not meet the conditions | Check with the town's people to see if there are any purchase conditions such as for beginners |
| I bought it but can't operate it | Check the owner with `/plot perm`, and check [Authorities] (../permissions/) and town rules |
| Group information has appeared | Check [Group buying and selling] (../land-settings/#区画をグループにまとめる) |

Purchasing alone does not disable town building rules or protections from other plugins.
If you don't know, try telling the townspeople where the lot is and the error that appears.
