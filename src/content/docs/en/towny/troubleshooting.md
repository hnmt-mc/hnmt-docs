---
title: 🛠️ When you have trouble in Towny
description: Confirmation procedure when you can't build, can't enter town, can't buy land, or can't move
sidebar:
  order: 14
---

If things don't work out, you don't have to reconfigure everything from scratch.
First, let's check the displayed message and your current location!

## Blocks cannot be placed or destroyed

1. Check the town you are currently in with `/town here`
2. Check the owner of the parcel in `/plot perm`
3. Check whether it is town land, your own land, someone else's land, or a wilderness area.
4. Tell the owner/mayor of the town about the MCID and "what you want to do" and ask about authority.

You cannot build on all plots just by entering the town.
Even if you just make someone a friend, you won't be able to use it unless `friend build` etc. are allowed.
Check the scope and target of changes in [Permission Description] (../permissions/).

## I don't get an invitation to town/I can't enter

`/invite list` to confirm that it has arrived.
If you have set the invitation to be ignored in `/resident toggle ignoreinvites`, please cancel it.
Also check to see if you already belong to another town, if your invitation has expired, and if you meet conditions such as the maximum number of people.
If free join is disabled, a reply to the invitation is required instead of `/town join`.

## Can't buy land

Check to see if the plot you're on is for sale, if you can afford the price, and if you haven't reached the personal ownership limit.
There may be requirements for the number of days you belong to a town, or you may need to purchase the entire group.
Please make sure that you are not confusing `/town claim`, where the town acquires territory, with `/plot claim`, which residents purchase.

## Unable to move to spawn

Check if the destination is public, if you can pay the fee, and if there are any waiting times, affiliations, or travel restrictions from hostile areas.
If the reason is due to being incarcerated or server-side restrictions, hitting repeatedly won't solve the problem.
`/town spawn` and Hinomoto Server's `/spawn` have different destinations and mechanisms.

## I don't know why I lost money

Check `/resident tax` for resident tax and land tax, and `/towny time` for daily processing.
The mayor/king should look at the bank's history and find out about maintenance costs, acquisitions, deposits and withdrawals, etc.
Checking your balance and history before retrying a transaction that shows a failure will help prevent duplicate transfers.

## Command not found/no permissions

Open help with `/town ?` or `/plot ?` and check the Tab suggestions.
If the abbreviation overlaps with another plugin, first use a longer name such as `/town` or `/resident`.
If there is still a conflict, check with the administrator to see if a command with a namespace like `/towny:town` is registered.

Even if it appears in the help, you may not be able to use it due to permissions or function settings.
Please distinguish the war command of another plug-in from Towny itself.

## What to tell when consulting

- My MCID
- Executed command and exact error message
- Town name, world name, location where the problem occurs
- What did you try to do and when did you wake up?

Please do not post personal information of yourself or others, or confidential information of your connection destination.
It will be easier to proceed if you consult the mayor about land and positions within the town, and the management about problems with the command itself or server settings.
