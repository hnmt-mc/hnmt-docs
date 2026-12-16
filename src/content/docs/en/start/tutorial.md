---
title: 🧩 Tutorials tailored to your actions
description: How to proceed with the guidance you receive after participating in the town or creating a shop, ending and restarting
sidebar:
  order: 2
---

I made it into town, but what should I do next? I opened a shop for the first time, but I wonder if it will sell?
In such situations, we will guide you through chat about the next step that matches your current actions!

You don't have to memorize everything at once.
You can operate the game while following the instructions, or you can read only what you need and play at your own pace.

## How to proceed with the guidance

1. If the target operation, such as joining the town or registering a home, is successful, the guidance will begin.
2. Read the instructions displayed in the chat and take the necessary action
3. Once the operation is confirmed to be successful, pause briefly and proceed to the next step.
4. Read the last explanation and press <strong> [Confirmed] </strong> to complete the guide.

Simply entering the command will not proceed. If you are unable to perform an operation due to insufficient money or other reasons, please check the displayed reason.
There is no need to repeat deposits and purchases over and over again when the instructions do not proceed.

Only one guide can be displayed at the same time.
When participating for the first time, after receiving instructions such as receiving tools, you will proceed to a tutorial tailored to your activity.

### Example after creating a town

| Order | Check according to the instructions |
| --- | --- |
| 1 | View information about your town at `/town` |
| 2 | Put operating funds into the town bank. Check the required amount first |
| 3 | Expand the town's territory if necessary and confirm the area you want to protect |
| 4 | If you have someone living with you, talk to them and invite them to town |
| 5 | Read the last explanation and complete the guide |

Deposits, acquisition of territory, and invitations are not compulsory.
If you are not ready for the steps yet, press <strong> [Skip this step] </strong>.
For specific costs and operations, please see [Town establishment and territory] (../../towny/town-land/) and [Banks and taxes] (../../towny/economy/).

## What you can do with the button

| Button | Action |
| --- | --- |
| [Enter command] | Enter command candidates in the chat input field |
| [Skip this step] | Skip the current step without performing any operations |
| [Confirmed] | Confirm the last explanation and complete the guidance |
| [End tutorial] | **Stop automatically displaying all tutorials** |

:::tip[Check the contents of the command before sending]
Pressing [Enter command] does not execute the command immediately.
Please check the amount, town name, player name, etc., and edit the necessary parts before sending.
The skip button does not cost you money or change your land settings.
:::

:::caution[The exit button does not close only the current guidance]
If you press [End Tutorial], all tutorials will stop automatically displaying, including the information for first-time participants.
If you want to restart, please use `/tutorial on`.
Even if you stop inviting first-time participants, the distribution of beginner kits will not be cancelled.

If you read to the end and complete one guide, you will continue to see other tutorials.
:::

## Read again/switch display

| Command | What you can do |
| --- | --- |
| `/tutorial` | Display the current guidance again |
| `/tutorial off` | Stop automatic display of all tutorials |
| `/tutorial on` | Resume automatic display and continue guidance along the way |
| `/tutorial guide` | Open and read the guidebook |

You can open the guidebook even if automatic display is disabled.
`/tutorial guide` is a command to read a book, not an operation to receive another item.

Your progress and display settings are saved. Even if you leave partway through, you can continue the next time you join.
Once the guidance is completed, it will not be displayed again from the beginning even if you perform the same operation.
`/tutorial on` is also not a command to redo a completed guide.

## When will I receive the information?

There are 29 types in total. When the situation actually arises, we will guide you through the relevant content.
There are conditions such as position and owner, and the same information is not sent to the entire town at once.

For Hinomoto Server, you will receive 28 types other than "First Resource Server", and for Resource Server, you will receive only "First Resource Server".

### Start living

| Opportunity | Main information |
| --- | --- |
| First time participant | Open guidebook/register home |
| Register a new home | Open the home screen/try moving |
| You will receive a teleport request | Check the direction of travel and approve or reject |

Please also refer to [First Step] (../first-steps/), [Home] (../../life/home/), and [Teleport Application] (../../life/tpa/)!

### Participate in/operate the town

| Opportunity | Main information |
| --- | --- |
| Create a town | Town information, banks, territory, and inviting residents |
| Participate in the town | Information about the town you belong to, land and living rules |
| Taking over as town mayor | Checking the town's status and operating funds |
| Acquisition of town territory | Boundaries and protection/use of land |
| Deposit money to the town bank | Difference between personal money and town funds |
| Inviting residents to the town | Preparation before participation and information on where to live |
| Selling land | Plot range, price, and handling after purchase |
| Purchase land | Information and building rules for your land |
| Change land authority | Differences in permitted operations such as building and item use |
| Add Towny friends | Land operations allowed to friends |
| Assign town positions | Check authority for the town mayor |
| Change town taxes | Confirm amount and method and explain to residents |
| Change town spawn | Arrival location safety and usage conditions |
| Creating a nation | National information/consultation with member towns |
| Town joins the nation | Information on membership and dissemination to the town for the town mayor |

If you are confused about town protection or job titles, check [Building and operation privileges] (../../towny/permissions/).
Before changing settings, be sure to check who is allowed to perform what operations!

### Continue shopping

| Opportunity | Main information |
| --- | --- |
| Create a shop | Management panel, price changes, product replenishment |
| Selling shop is sold out | Check management panel and replenish products |

Sold out notifications will begin when we confirm that the item has gone from being in stock to being sold out.
You can check the operation details in [Create your first store] (../../quickshop/creating/) and [Manage your store] (../../quickshop/managing/).

### First time playing

All are short guides that you can read and confirm.

| Opportunity | Main information |
| --- | --- |
| Caught my first fish | Timing of reeling/Illustrated guide |
| Planting rice seedlings for the first time | Water, growth, and harvest |
| Polished rice for the first time or exchanged rice at a rice warehouse | Market price/cooking rice at a rice warehouse |
| Holding food for the first time | Food utensils: buckwheat and tea |
| Holding a sword for the first time | How to use the scabbard/Iai |
| Picking up a gun for the first time | Loading, firing, bullets, and weather |
| Flying in the sky for the first time | Notes on where to fly and when the time is up |
| Opened or completed a daily quest for the first time | [Tasks and Rewards](../../life/quest/) |
| Entering Resource Server for the first time | How to return to Hinomoto/Resource Server rules |

## When guidance does not appear or progress does not occur

| Status | Things to check |
| --- | --- |
| Stopped automatic display | Resume with `/tutorial on` |
| Missed the chat | Display current information with `/tutorial` |
| "No guidance in progress" appears | There is no guidance that can be advanced. You can open the reading material with `/tutorial guide` |
| The command does not proceed | Check if the operation was successful. Skip unnecessary steps |
| Buttons do not respond | Use the guidance reissued with `/tutorial` instead of the old guidance buttons |
| After passing through town, town guidance stopped | Guides that require affiliation or position will be suspended until the conditions are met |
| Shows loading | Wait a moment and try again |
| It appears that it cannot be saved or confirmed. | Automatic guidance will be put on hold. If it repeats, please inform the management of the display contents |

If you fail to save your display settings, the settings may not remain until the next time you join.
After recovery, please set again using `/tutorial off` etc.

Not all guidance will be provided later for operations performed before installation or while automatic display is turned off.
You can also find the instructions you need on each page of this guide.
