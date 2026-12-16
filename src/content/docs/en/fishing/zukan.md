---
title: 🐟 Collect fish and fill up the picture book
description: 12 types of fish, length and weight, narrowing down the picture book and size ranking
sidebar:
  order: 3
---

Even if it is the same fish, the size will be different every time you catch it.
Let's fill up the picture book while finding your first one or updating your own record!

## Open picture book

| Command | What you can do |
| --- | --- |
| `/zukan` | Open your fish encyclopedia |
| `/zukan プレイヤー名` | Open the specified person's encyclopedia |

The encyclopedia records the number of fish caught, maximum length, maximum weight, and date of first fishing.
Length and weight are separate records. Even if the length is the same, there are individual differences in weight, so the next one may improve your record!
If you haven't caught any fish, "???" will be displayed, and you can read hints about their habitat.

:::note[The encyclopedia can be viewed by other people]
Encyclopedia records will be made public. There is no switching between public and private.
If you have participated in the past, you can also view it offline by specifying your name.
:::

## How to use the screen

| Operations | What you can do |
| --- | --- |
| Narrow down locations | Switch in the order of All → River → Shallow Sea → Deep Sea |
| Narrow down your discoveries | Switch in the order of all → caught fish → still fish |
| Sort | Standard order → Caught fish first → Switch in order of rarity |
| Click on the fish you caught | View the description of the fish, approximate size, locations and conditions where it is most likely to be caught, records, size ranking, and dishes you can make |
| Return to list | Return to fish list while keeping filters and sorting |
| Previous page/next page | Switching when there are multiple pages |
| Close | Close picture book |

You cannot open the details screen for fish that have not been caught yet.
Filtering and sorting will return to their initial state when you close that screen.

The picture book has 6 levels, with operation buttons on the top level and fish in the remaining 45 squares.
The rarity can be determined by the color of the fish's name and a star. ★1 is blue, ★2 is green, and ★3 is orange. Undiscovered fish are gray.
If you collect all 12 types, the top decoration will turn gold and the number of books you have collected will shine!

If you hover your cursor over an undiscovered fish, you can read hints about the location, time of day, weather, and suitable rod.
The items displayed differ depending on the fish. Try using it when looking for fish you haven't found yet.

## Fish and places to catch

Size, habitat, and rarity are default settings.
The location is determined by the [biome with needles] (../getting-started/#場所を変えてみる), and deep sea fish require a boat rod.

| Fish | Normal size | Location | Rarity |
| --- | --- | --- | --- |
| Eel | 40~100cm | River | ★★ |
| Salmon | 50-90cm | River/shallow sea | ★ |
| Kohada | 8-16cm | River/shallow sea | ★ |
| Konoshiro | 17-30cm | River/shallow sea | ★★ |
| Thailand | 30~100cm | Shallow sea | ★★ |
| Flounder | 40-80cm | Shallow sea | ★★ |
| Mackerel | 25-50cm | Shallow sea | ★ |
| Yellowtail | 40-79cm | Shallow sea/Deep sea | ★★ |
| Yellowtail | 80-130cm | Shallow sea/Deep sea | ★★★ |
| Squid | 20~60cm | Deep sea | ★★ |
| Amberjack | 50-150cm | Deep sea | ★★★ |
| Tuna | 80~300cm | Deep sea | ★★★ |

Kohada becomes Konoshiro from 17cm, and Yellowtail becomes yellowtail from 80cm.
In the encyclopedia, they are counted as separate fish. If you catch a big one, check out the name!

The "ease of entry" in the encyclopedia is a guideline. The actual ease of fishing will vary depending on the time of day, weather, rod, and bait, so the display alone will not determine your next catch.

## Aim for the big record

Among the ★3 fish, those that are larger than the specified size are "big fish."
You can check the criteria for big items on the picture book details screen.

When you update your personal best, you will be notified, and some big ones will also be notified as a whole.
If you use a big fish for [Cooking] (../cooking/), the amount of satiety recovered will increase slightly by default.
It's also fun to record your records and then eat them!

## “Extra large” fish that are larger than normal

On rare occasions, you will catch fish larger than the normal sizes listed in the table above.
This is "extra large". By default, it occurs 0.5% of the time when a dedicated fish is determined.

Corrections for rod, bait, time of day, etc. are not included in the extra-large lottery.
"Big" is determined by rarity and size, and "extra large" is a lottery that exceeds the normal size range, so they do not have the same meaning.

## See size ranking

You can check the size ranking of the fish you caught from the details screen of the fish you caught.
Although the name is "Size Ranking", the ranking criteria is not <strong> length but weight </strong>.

- Displays the names, weights, and dates of the top 5 fish caught.
- The maximum weight of the fish caught per person is eligible. Also includes offline people
- Kohada and Konoshiro, yellowtail and yellowtail are counted together as the same lineage.
- If they have the same weight, they have the same rank. For example, there will be 1st, 1st, and 3rd place, and the person who caught the fish first will be at the top of the list.
- Following the top list, the ranking of the book owner will also be displayed. If it's someone else's encyclopedia, it's that person's ranking.

If there is no weight recorded, "Unrecorded" will be displayed.
Fishing results before the weight function may contain weight estimated from the saved length.

Even if ranking calculation fails, the encyclopedia itself can be opened.
If the message "Aggregation failed" is displayed, please wait a moment and try again.

## When a name or record cannot be found

- Specify the name using the MCID used when the other party last joined. You can also use Tab completion
- You cannot specify people who are not in your participation history. If there are duplicate histories with the same name, try when the other person is online
- Regular cod, salmon, etc. are not recorded in the encyclopedia. By default, 20% of the replacement targets can be caught as normal fish.
- Just holding the fish you received does not record the fish you caught.
- If loading fails, please wait for a while and try again, and if it repeats, please notify the administrator.
