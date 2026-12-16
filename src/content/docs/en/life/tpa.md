---
title: 🤝 Teleport application
description: How to meet up with players on tpa/tpahere, and procedures for approval/rejection/cancellation
sidebar:
  order: 3
---

Go see your friend's architecture or go on an adventure together!
By using a teleport request, you can meet up with the other party after receiving their approval.

The command you use will change depending on whether you go to the other person or call the other person here.**

## Choose to go/call

| Command | Direction of movement |
| --- | --- |
| `/tpa` | Me → other person's place |
| `/tpahere` | Opponent → My place |

Both are executed by appending the other party's MCID to the end of the command.
You can complete the name by pressing the Tab key, so you can enter part of the name and select from the suggestions.
Please use it when the other person is also online.

:::caution[In a call request, the person who approves will move]
When `/tpahere`'s request is received, you will move to the other party's location.
Check the applicant's name and direction of travel before approving.
:::

## go to the other person

For example, if you want to go to `Alex`, run the following command:

```text
/tpa Alex
```

1. Send your request and wait for the other party to approve it.
2. Once approved, the countdown will begin.
3. Wait there and move to the other party.

By default, you will be moved **5 seconds** after being approved.
While waiting, the remaining time and a notification sound will be displayed, so wait until the move is complete!

## Call the other person here

Secure a safe foothold at the location where you want to invite the person, and then apply.

```text
/tpahere Alex
```

Once `Alex` approves, a countdown will begin on **Alex's side**.
Once finished, Alex will move here.

:::tip[Let's wait at the meeting place]
The destination is the position of the opponent at the end of standby.
It will be easier for the caller to join you if you wait in a comfortable place with scaffolding!
If the destination person moves while loading, the process may be canceled.
:::

## Reply to the received request

The applicant, direction of movement, expiration date, and <strong> [✔ Approve] [✕ Reject] </strong> are displayed in the chat.
Please check the contents and press one of the buttons.

You can also reply with commands.

| Command | Operation |
| --- | --- |
| `/tpaccept` | Approve the received application |
| `/tpdeny` | Reject the received application |

### When multiple applications are received

Press the button for the request you want to respond to, or add the requester's name to the command.

```text
/tpaccept Alex
/tpdeny Alex
```

<strong>You do not need to enter both. </strong>Please choose either approve or decline.
Even if you run it without giving it a name, it won't pick one out of several and approve it.

Old applications or expired buttons cannot be used.
If you receive a new request from the same person, please reply using the new request button.

## Cancel application/movement

If you want to cancel the request you sent, run the following command:

```text
/tpcancel
```

Those who have applied can also cancel their waiting list after approval.
**To decline a received application, press `/tpdeny` before approving it. **

By default, movement will be stopped if the person actually moving walks while waiting or takes damage.
It cannot be undone simply by moving the viewpoint.

:::note [When the called party wants to quit after approval]
The person who received `/tpahere` is not the applicant and cannot cancel the application with `/tpcancel`.
By default, the process can be canceled if the person moving leaves the location.
:::

## Deadlines and waiting times

| Item | Initial settings | When to start counting |
| --- | --- | --- |
| Application expiration date | 120 seconds (2 minutes) | From the time you submit your application until you are waiting for approval |
| Wait until moving | 5 seconds | From when the other party approves |
| Interval until next request | 10 seconds | From when the previous request was sent |

These times and cancellation conditions due to movement/damage will change depending on the server settings.
Please check the remaining time and information actually displayed.

Each person can submit one application at a time.
If you wish to resend your application, please either cancel your current application or wait for a reply or the deadline to expire.
Even if you cancel, the waiting time for reapplying will not be skipped.

## When you can't move

| Display/Status | Things to check |
| --- | --- |
| Can't find player | Check MCID and if the other person is online |
| Cannot apply to yourself | Enter the MCID of the person you want to transfer |
| Application/transfer processing | Cancel your application or wait until the ongoing process is finished |
| Unable to teleport with the other party | Check if both parties are in normal status or if permissions or ignore settings are involved |
| Application not found or expired | Ask the other party to send you a new application if necessary |
| No safe foothold/outside the border | The person you are meeting with must move to a safe foothold within the border and then reapply. |
| Cannot load in time | It will not be retried automatically, so please wait for a while and try again |

Cannot be used while riding in a vehicle, with a passenger, or while dead.
If either person leaves, the application/standby will be canceled and will not be resumed even if you re-enter.

[Ignore setting](../messages/) applies in both directions.
If either party ignores the other party, they will not be able to apply or move.

If the error occurs repeatedly, please note the message displayed, the time it was executed, and the location of both parties and contact the administrator.

## Other transportation methods

- To return to your base, [Home](../home/)
- To return to the common spawn, [Spawn](../spawn/)

Please use the teleport request when you want to play together at the other person's place!
