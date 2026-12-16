---
title: 🤝 Participating in the town and controlling residents
description: How to find a town, reply to invitations, leave, use your profile and friends
sidebar:
  order: 2
---

When you find a town that interests you, start by talking to the townspeople!
It will be easier to start living if you listen to the rules of where you live and the building before participating.

:::caution[Check the cost after participating]
Depending on the town, resident tax or land tax is required.
It's safe to read the town's information and guide, check the amount and timing of payment, and then participate!
For more information, please see [Bank/Taxes/Maintenance Fees] (../economy/).
:::

## Find a town and join

| Command | What you can do |
| --- | --- |
| `/town list [ページ]` | See list of towns. The second page is `/town list 2` |
| `/town 町名` | View information on the specified town |
| `/town join 町名` | Enter a town where free participation is valid. Cannot be used in invitation-only towns |
| `/invite list [ページ]` | View town invitations addressed to you |
| `/invite accept 町名` | Accept the invitation from the specified town |
| `/invite deny 町名` | Decline invitation from specified town |
| `/invite deny all` | Decline all town invitations |
| `/accept [町名]` | A short command to accept an invitation. If you have received more than one, please specify the town name |
| `/deny [町名]` | Short command to decline invitation |

`accept` and `deny` are standard names.
If this has been changed in your settings, please follow the buttons and instructions in the invitation you receive.
You can check the input method for that server at `/invite` or `/invite ?`.

For example, if you receive an invitation from a town called `Sakura`, you would respond with `/invite accept Sakura`.
You cannot participate if you are already in another town.
If your invitation has expired, ask someone in town to send it again.

:::tip[If you are unsure which town to enter]
Let's tell the people in town what you want to do, such as ``I want to enjoy architecture'' or ``I want to go on an adventure together''!
It will be easier to find a town that suits you by asking not only if you can participate, but also the atmosphere and architectural rules of the town.
:::

:::tip[If you can participate, let's take a look at the town information first]
Please check the town you belong to on `/town` and ask the townspeople where to build and where to store your belongings.
Just joining a town does not mean that you will be able to use all the land freely.
[Tutorial](../../start/tutorial/) will also guide you through confirmation after participation.
:::

## View information about yourself and the town

| Command | What you can do |
| --- | --- |
| `/resident` | View resident information such as your affiliation and land owned |
| `/resident プレイヤー名` | View information on the specified resident |
| `/resident list` | View the online resident list |
| `/resident tax [プレイヤー名]` | Check the taxes paid by residents. Requires economic function |
| `/resident plotlist [プレイヤー名] [ページ]` | View a list of owned lands. My second page is `/resident plotlist 2` |
| `/resident outlawlist [プレイヤー名]` | View a list of towns whose residents are designated as outlaws |
| `/town` | View information about your town |
| `/town here` | Check the town where you are currently standing |
| `/town online [町名]` | See the town's online residents |
| `/town reslist [町名]` | View town residents including offline |
| `/town ranklist [町名]` | View town positions and persons in charge |

`/resident` can also be written as `/res`, and `/town` can also be written as `/t`.
For example, `/res tax` is the same operation as `/resident tax`.

## Move to town or your base

| Command | Destination and conditions |
| --- | --- |
| `/town spawn` | Move to spawn in your town |
| `/town spawn 町名` | Move to the specified town. Restricted by visibility settings, affiliation, movement permissions, etc. |
| `/town outpost` | Command to move to the town outpost. Outposts cannot be used on Hinomoto Server |
| `/resident spawn` | Move to your bed spawn that Towny recognizes. There are conditions such as beds and privileges |

In the current settings, Towny's spawn movement is a **5 second wait**.
Your own town is free, towns of the same nation cost 5ryo, and towns of allies cost 10ryo.
The published town is basically 10ryo, and the town's price setting is also reflected.
Please check [Moving fee settings] (../server-settings/#町のスポーンへ移動する) and the instructions at the time of execution.

Movement from hostile areas and actions during movement may be restricted.

This is a different function from Hinomoto Server's `/spawn` and `/home`.

## Write a self-introduction

```text
/resident set about 建築が好きです！ よろしくお願いします
```

You can display your self-introduction in resident information.
`/resident set about clear` or `none` clears it, and `reset` returns it to the server's initial sentence.
There are restrictions on the characters and length that can be entered.

## Register a friend

| Command | What you can do |
| --- | --- |
| `/resident friend add プレイヤー名 [プレイヤー名…]` | Add to your friend list |
| `/resident friend remove プレイヤー名 [プレイヤー名…]` | Remove from list |
| `/resident friend list` | View registered friends |
| `/resident friend list online` | See who is online among registered users |
| `/resident friend clear` | Cancel all friend registrations. Same operation for `clearlist` |

If the person is registered as a resident on the server, you can specify the name even offline.
You are not automatically added to the other party's list.

Friend registration is not just a contact information.
That person will also be able to do the construction and operations that you allow `friend` to do on your land.
Please check [Land Authority](../permissions/) before registration.

## Pass through town

`/town leave` Leave your town.
How you handle your property varies depending on the type and setting of the land, so consult with the townspeople about what to do with your house and belongings before doing so.
General land and embassy land are treated differently.

To become the town mayor, you must first perform [Town Mayor Takeover] (../town-management/#町長を引き継ぐ).
If the reason you can't enter another town is because you belong to your current town, please accept the invitation again after leaving the town.
