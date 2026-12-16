---
title: 🤝 Joint management and store takeover
description: How to add/remove store staff and precautions when changing the owner
sidebar:
  order: 4
---

Share replenishment with your friends, or keep the shop running with everyone in town.
Collaborative management is convenient, but be sure to check who can control what before using it!

The ``staff'' here refers to the people who help the store.
This is not a function to become an operating staff member of Hinomoto Server.

## Add store staff

Execute while looking at the target store. Replace `Alex` with the other party's MCID.

```text
/qs staff add Alex
```

Depending on the settings, it can also be added from the staff item in the management GUI.
Check the list after registering.

```text
/qs staff list
```

:::caution[The authority is not limited to replenishment]
Standard staff privileges include access to inventory, as well as changes to prices, products, and transaction quantities.
Please only add people you trust so that you can retrieve your items.
The actual operations you can use depend on the server permission settings and the permissions of each store.
:::

## When you finish helping

If you want to remove one person, use the following command:

```text
/qs staff del Alex
```

If you want to cancel the staff registration of all staff, check the target store and execute it.

```text
/qs staff clear
```

After canceling, please check `/qs staff list`.

## Also check land rights

QuickShop staff registration and Towny land/chest operation permissions are separate settings.
Just registering does not mean that you can open all the chests in town or use the town's offices.

If you are unable to replenish, please also check [Building and operation permissions] (../../towny/permissions/).
Before you expand your town-wide authority to do the work, narrow down the areas and people you need to work with.

## Change shop owner

If the ownership transfer function is available, the original owner will apply while looking at the store.

```text
/qs transferownership Alex
```

The receiving party will approve the application after checking it.

```text
/qs transferownership accept
```

Click here if you do not receive it.

```text
/qs transferownership reject
```

:::caution[This is a major change from staff registration]
When you change the owner, the owner of the store itself changes.
Please consult with the other party first about inventory, money used for purchase, location fees in town, and how to handle removal.
Don't think that the land owner will change automatically, but check the settings on the Towny side separately.
:::

You may not be able to use it depending on the settings, such as restrictions on transfer of the purchase store.
Please do not force yourself to manipulate another person's chest and inform the management of the reason for the display.

Confirmation source: [Standard version staff operation] (https://github.com/QuickShop-Community/QuickShop-Hikari/blob/6.3.0.3/quickshop-bukkit/src/main/java/com/ghostchu/quickshop/command/subcommand/SubCommand_Staff.java), [Standard in-shop authority] (https://github.com/QuickShop-Community/QuickShop-Hikari/blob/6.3.0.3/quickshop-api/src/main/java/com/ghostchu/quickshop/api/shop/permission/BuiltInShopPermissionGroup.java), [Ownership transfer] (https://github.com/QuickShop-Community/QuickShop-Hikari/blob/6.3.0.3/quickshop-bukkit/src/main/java/com/ghostchu/quickshop/command/subcommand/SubCommand_TransferOwnership.java)
