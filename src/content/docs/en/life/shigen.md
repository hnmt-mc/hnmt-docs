---
title: ⛏️ Resource World and Private Reserve
description: How to get to the resource world, monthly reset, how to use the private world
sidebar:
  order: 12
---

Resource World is a world where you can freely enjoy building and mining. It is a different world from the main one, and is remade every month.

Below, Hinomoto Server will be referred to as the "main server" and the server with the resource world will be referred to as the "Resource Server."

## How to get there and how to get back

1. Execute `/shigen` on the main mackerel.
2. If this is your first time, read the instructions and press "Agree and enter".
3. Go to Resource Server. To return, use `/hinomoto`.

Inventory, ender chest, and experience points will be synchronized with the main mackerel.  
Anything you get in the resource world can be brought back to the main mackerel.

## Rules of Resource World

- There is no PvP in the Resource World and Nether.
- You will not lose your belongings even if you die.
- The spawn area is protected. Blocks cannot be placed or broken within this range.
- Please be careful of dangers such as lava, suffocation, and falling.
- The world will be rebuilt on the 1st of every month at 4:00 (Japan time).
- We will notify you in-game 3 days, 1 day, and 1 hour before the reset. You can also reach the management via Discord (if configured).

The notice time and reset date and time may change depending on the server settings.

## Private world

Resource Server allows you to rent your own world.
The rate as of November 8, 2026 is 500ryo per hour. Minimum 500ryo, maximum 72 hours. Fees, upper limits, and unloading times may vary depending on server settings.

### Borrow/Extend

The private command is `/rental`. If you run just `/rental`, the menu will open.

```text
/rental rent 金額
/rental extend 金額
```

- Calculate the period from the amount. Round down to the nearest whole minute.
- When the world is busy with preparations, contract time will advance while you wait.
- You cannot extend the time beyond the maximum remaining time (72 hours).

### Entrance ticket for people

```text
/rental allow プレイヤー名
/rental deny プレイヤー名
/rental ticket 価格
/rental ticket buy
```

- Can be entered by the renter and anyone he or she has permission to enter. Management may come in for confirmation.
- If you sell admission tickets, the people who bought them will also be allowed in. Sales go to the lessee. You can't choose who you buy from. Buy the cheapest ticket among the contracts that are on sale and not yet available.
- Admission tickets will not be sold initially. I will sell it only when I decide on the price.

### Check status/enter

```text
/rental info
/rental enter
/rental
```

In the `/rental` menu, you can borrow from the 1, 3, 6, 12, and 24 hour buttons.  
You can also enter, receive information, purchase tickets, and switch between PvP from the screen.

### PvP

```text
/rental pvp on
/rental pvp off
```

Switch PvP in a private world. Immediately after borrowing, the default is according to the server settings.

### Deadlines and grace periods

- We will notify you when the deadline is less than 24 hours and 1 hour in advance.
- When the deadline expires, people in the world will be returned to the lobby.
- There is a grace period of 24 hours after the deadline, during which you can extend the deadline.
- When the grace period ends, the world will be deleted.
- A world that is empty for 5 minutes will be automatically unloaded.

You can also have multiple rentals. Extensions, permissions, prices, PvP, and information operate on the newest contract. Entry/admission tickets may be subject to a separate contract.

## Attention

- The resource world will be rebuilt regularly, so please use the main mackerel to rebuild the buildings you want to keep.
- Private worlds will also be deleted after a 24-hour grace period after the deadline.
- When the server load is high, world preparation may be delayed.
