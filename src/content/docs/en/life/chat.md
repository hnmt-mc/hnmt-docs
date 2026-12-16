---
title: 💬 Use chat
description: How to use TownyChat's general chat, town chat, and individual messages
sidebar:
  order: 4.5
---

You can choose the range of chat according to the person you want to talk to!

## Overall and Town Conversation

TownyChat's standard channels can be toggled with the following command

| Command | Scope of conversation |
| --- | --- |
| `/g` | General chat |
| `/tc` | Chat in your town |
| `/nc` | Chat for your country |
| `/ac` | Chat with nations that are allied with your nation. If channels and permissions are enabled |
| `/l`・`/lc` | Local chat for people nearby. Distance and world range depend on settings |

If you do not belong to a town or country, you cannot use that channel.
Channel names and commands may change depending on your settings.

## Send to another range only once

If you continue the text like `/tc メッセージ`, you can send it to that channel only once.
Before sending, check who the channel will reach.

For example, if you send `/tc はじめまして！ 家を建てられる土地はありますか？`, you can talk to people in town.
If you switch only with `/tc`, the conversations you enter normally after that will also become town chat.
To return to the whole page, use `/g`.

## Check the receiving channel

| Command | What you can do |
| --- | --- |
| `/channel`・`/channel ?` | See help for channel operations |
| `/channel list` | Check the channels you can receive and your participation status |
| `/channel join チャンネル名` | Participate in channel reception |
| `/channel leave チャンネル名` | Exit from channel reception. Only if you are allowed to leave |
| `/channel soundtoggle チャンネル名` | Switch the notification sound for that channel |
| `/resident toggle ignoreotherchannels` | Suppress/return reception of channels that can be ignored except those currently selected |

`/ch` is an abbreviation of `/channel`.
`/join チャンネル名` and `/leave チャンネル名` are also available, but if it overlaps with another plugin, please use the long format.

For `チャンネル名`, use the name displayed in `/channel list`.
For example, if you want to switch the sound of the channel displayed as `general`, use `/channel soundtoggle general`.
Channels for which no sound is set will not produce sound even if you switch.

`/channel join` is for "participating in reception," and `/g` and `/tc` are for "selecting the usual destination."
They don't mean the same thing.
Even if you can receive the channel, you may not have the right to speak, or you may need to belong to a town or country.

## When the conversation is not received

Check your destination and the recipient's reception status.
If it's a local chat, it'll check the distance, and if it's a town/country chat, it'll also check the affiliation.
If you are unable to send due to mute or short-time posting restrictions, please follow the displayed reason.

`/channel mute`, `unmute`, `mutelist`, and `/townychat reload` are for management and moderation purposes and are not included in the operating instructions for the general public.
Setting to ignore individual messages is a separate function from TownyChat's reception channel.

## Talk to one person

For individual consultation, you can use [Personal Message](../../life/messages/).
`/msg プレイヤー名 メッセージ` allows you to send only to the other party.

## Copy chat

Hinomoto Server's TownyChat allows you to copy the entire display, including name and channel name, by clicking on the chat

## Related information and sources

[Starting Towny] (../../towny/) explains how to participate in the town, and [Operation of residents] (../../towny/residents/) explains how to respond to invitations.

Server settings have priority for channel commands, distance, authority, and notification sounds.
If the name differs from the standard name on this page, please check `/channel list`.
The operations are based on Hinomoto Server's [Public Fork command implementation] (https://github.com/hnmt-mc/TownyChat/blob/978c1f9620820b051f9b44c48768e1944c5adae7/src/com/palmergames/bukkit/TownyChat/Command/ChannelCommand.java) and [Standard channel definition] (https://github.com/hnmt-mc/TownyChat/blob/978c1f9620820b051f9b44c48768e1944c5adae7/resources/Channels.yml).
