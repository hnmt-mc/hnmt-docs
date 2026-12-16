---
title: ✉️ Individual messages and ignore settings
description: Individual conversation and reception settings using msg, reply, and ignore
sidebar:
  order: 4
---

If you want to talk without showing other people, you can use private messages.

## Send to recipient

```text
/msg プレイヤー名 メッセージ
```

When entering a player name, press the **Tab key** to select suggestions.
`/m`・`/tell`・`/w`・`/whisper` can also be used for the same purpose

## Reply

```text
/reply メッセージ
```

You can also reply with `/r`
You cannot send a message if there is no one to reply to or if the other party has left.

## Stop individual messages

```text
/ignore プレイヤー名
```

If you register the ignore setting, you will not be able to send or receive individual messages with the other party.
You can release it by running the same command again

You can specify someone who has joined the server even when you are offline.
You can check the person you have registered with `/ignore list`

:::note[Applicable to individual messages]
Ignore settings apply to `/msg` and `/reply`
This is not a feature that hides regular chat.
:::
