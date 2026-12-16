---
title: ⚔️ Rules and Commands of War
description: From declaring war to siege, occupation, rebellion, and even applications on Discord, I will summarize how to play war and the commands.
sidebar:
  order: 1
---

This is a player guide for the Hinomoto Server war plugin **hnmt-war**.  
It runs on Paper 1.21.11 / Towny. SiegeWar is not used.  

:::note
This page matches the implementation of `1.26.0`.  
Numbers are default values and may change based on server administration settings in an actual server.  
:::


## War as seen in video  

<div class="war-footage">
  <figure>
    <video controls muted loop playsinline preload="metadata" poster="../assets/war-cinematic.jpg">
      <source src="https://hnmt.jp/assets/video/war-cinematic.mp4" type="video/mp4" />
    </video>
    <figcaption> Beacon lights stretching across the island at night — the state of the war zone</figcaption>  
  </figure>
  <figure>
    <video controls muted loop playsinline preload="metadata" poster="../assets/war-combat.jpg">
      <source src="https://hnmt.jp/assets/video/war-combat.mp4" type="video/mp4" />
    </video>
    <figcaption> State of a siege — soldiers gathering around the beacon</figcaption>  
  </figure>
</div>

---

## 1. Overview of War  

### Nations involved  

| Term | Meaning |  
|---|---|
| Attacking Nation | The nation that initiates war |  
| Defending Town | The town that is attacked. It does not have to belong to a nation |  
| Participating Nation | A nation that accepts a call to join and fights on one side |  
| Occupying Nation | A nation that wins the war and occupies the opponent's town |  

### Flow of War  

1. **Create a Nation**  
   Create a town and form a nation. To declare war, the attacking nation must have at least one town; it does not matter if there are zero residents.  

2. **Request War on Discord**  
   On the "War Request" channel, click the "Apply" button and enter the following items:  
   - Your nation
- Your MCID  
- Town to attack  
- MCID of the mayor of that town  
- Purpose of the war (Conquest / Looting / Sanctions / Liberation)  

A request thread will be created on the forum. You cannot post the same content consecutively.  

3. **Approval by the administration**  
When the administration checks the content and clicks 'Approve,' the declaration of war is communicated to the game.  
If successful, the thread tag will change to **At War**.  

4. **Wait for the battle time**  
The battle times are fixed (by default, every day at 18:00 / 20:00 / 22:00, etc.).  
One battle time is considered **one round**.  

5. **Siege begins**  
When the battle time arrives, a siege that hasn’t started yet will automatically begin.  
Beacons are placed in the wilderness 1-2 chunks outside the defending town.  
The king and vice king of the attacking side and the mayor and deputy mayor of the defending town register their soldiers.  
You can register using Towny soldier ranks (`/n rank add` or `/t rank add`) or `/war soldier add`.  

6. **Soldiers gather near the beacon**  
If soldiers are within 8 blocks of the beacon, **time spent** increases. Each soldier adds 1 per second.  
Allied or participating country's soldiers are also counted together. People who are not soldiers are not counted.  

7. **Win the round**
When the battle time ends, the side with the longer stay time wins that round.  
A tie goes to the defending side.  

8. **First to 4 wins**  
Of the 7 rounds, the side that wins 4 rounds first wins the war.  

9. **Occupation and Plunder**  
If the attacking side wins, they occupy and plunder the defending town.  
If the defending side wins, no occupation occurs.  

10. **Rebellion and Independence**  
The mayor of an occupied town can start a rebellion after a certain period.  
Winning the rebellion restores independence from the occupation.  

:::caution
One battle (60 minutes) counts as one round. Since there are 7 rounds, normally it takes **7 battle days** to determine the outcome.  
In tests, the operation proceeded with `session start` / `session stop`.  
:::
---

## 2. Rules of War  

### 2.1 Conditions for Declaration of War  

- **The attacking side is a country**, and **the defending side is a town**. You declare war on a town, not on a country.  
- You can declare war on a defending town even if it **does not belong to any country**.  
- The attacking country and the defending town must be **within 32 chunks (512 blocks)** of each other.  
  The determination is made using the nearest town of the attacking country. Declaration of war is not possible if they are in different worlds.  
- The attacking country must have **at least one town to serve as a foothold**.  
  You can declare war even if the town has 0 residents or 0 online players.
- The attacking country is not engaged in another war. The defending town is not on the defending side of another war. 
- You cannot declare war if the attacking country and the defending town's country are the same. 
- If the attacking country is in the "Arrogance" stage, new declarations of war are stopped (2.8 Plunder and Exploitation). 

A declaration of war can be made by the attacking king's `/war declare <防衛町> [目的]`. 
Admin and Discord applications are in the form of `/war declare <攻撃国> <防衛町> [目的]`. 
If you omit the objective, it becomes **conquest**. 
It can also be done automatically with Discord approval. 

**Purpose of War** Choose from the following four options. 

| Purpose | When You Win |
|---|---|
| **Conquest** | Occupy and plunder defensive towns. Just like in previous wars |
| **Looting** | No occupation, only looting and winnings received |
| **Sanctions** | No occupation or plundering, but sanctions will be imposed on defeated countries. No new declarations of war or requests to join the war will be accepted during sanctions |
| **Liberate** | Liberate the occupied defensive town from occupation. Do not occupy or loot |

The sanction duration is `war.sanction.days` (default 3 days). 

If you declare war on **Conquer** while the defense town is occupied by a third country, you will receive a warning stating "Overwrite that occupation" upon declaration. The declaration of war does not stop. 

Even if a defensive town belongs to the country, **only that town will be on the defensive side**. 
Other towns in the same country do not enter the defending side or the war zone. 

### 2.2 Time of Battle

- The time zone is **Asia/Tokyo**. 
- Each match lasts **60 minutes**.
- Default start time: 

| Day of the week | Start time |
|---|---|
| Monday to Friday | 18:00 / 20:00 / 22:00 |
| Saturday & Sunday | 14:00 / 18:00 / 20:00 / 22:00 |

- You cannot start a siege when it is not the time to fight. The stay time does not increase. 
- There is **no preparation period after declaring war**. You can start a siege immediately from the time of the declared battle (`war.preparation.hours` default 0). 
  If you set it above 0, you can prevent the siege from starting for that time. The rest can be checked in `/war status` and `/war info`. 
- Battles that defend the country, such as rebellions, can start immediately without any preparation period. 
- Operations start with `/war session start` and end with `/war session stop` without waiting for the schedule. 
- With `/war session`, you can check whether the battle is currently ongoing or what minutes are next. 
- Notifications will be sent to everyone on the server **10 minutes before the battle** and **5 minutes before the ending** (this can be changed in the settings). 
- When the battle time begins, everyone is informed of the location of the ongoing siege. 
  The number of attacking countries, defending towns, rounds, and beacons, as well as the coordinates of the first beacon, will be displayed. 

### 2.3 Siege and Beacon

- The siege begins against **Defending Town**. 
- Beacons stand in the wilderness **1 to 2 chunks** outside the territory of the defense town. 
- The basic number of beacons is a **multiple of 3**. The default is 3. 
- Beacons should be **3 chunks (48 blocks)** or more apart. 
- Choose a spot as flat as possible to stand the beacon. 
- If fewer than 3 can be placed, do not start a siege.
- **The location changes with each round. ** For 7 rounds, you use 7 wilderness locations. 
- Place **3×3 iron blocks** below the beacon, and colored glass on top. The beacon's original light is visible, but no separate thick pillar of light is emitted. 
- Beacons are named by numbers within the round, such as **Beacon I, Beacon II, Beacon III**. 
- The beacon **also stands on the water surface**. Save the water before standing and return it when turning it off. 
- Avoid places with lava, trees, chests, signs, or other blocks. This is to avoid damaging buildings or their contents. 
- If you can't place three beacons, you can also provide a reason in chat. 
- Natural blocks like grass, flowers, and snow layers that can be broken on the spot can be used as beacon bases. 
- If people are stacked at the beacon location, lift them upward. Simply standing on the base will not move you. When turning it off, apply a slow drop to prevent falling. 
- War beacons are used only as markers. Right-clicking does not open the effect screen, and you cannot insert ores to apply buffs. 
- The color of the beacon changes depending on the dominant side for **each beacon**. If the attacker is dominant, it is red; if the defender is dominant, it is green; if the score is tied, it is white. 
  If you reverse midway, the color of that beacon will also change. 
- For each beacon, the side that has been near it longer **holds that beacon**. 
- In a round, the side with the most beacons captured wins. If you hold two out of three beacons, you win that round. 
- Beacons, iron blocks, and colored glass cannot be broken by players, explosions, or pistons. If they disappear, they return to the next second. 
- **The beacon will disappear after each session ends. ** 
  Blocks shaved for beacons are restored to their original state when they disappear. 
- The beacon's location is not displayed on the SquareMap map. 

### 2.4 Soldier and Duration (× Seconds)

Those who go to war register as **soldiers**. Soldiers are determined in the following two ways: 

1. **Towny's Soldier Rank**
Attacking and participating countries use **Country Rank**, and defending towns use **Town Rank**. The rank name defaults to `soldier`. 
   ```text
   /n rank add <プレイヤー> soldier   （攻撃国・参戦国）
   /t rank add <プレイヤー> soldier   （防衛町）
   ```
2. **Soldier Roster**   
   Add to the roster for each country or town. The roster remains even after the war ends and can be used directly in the next war within the same country or town. 
   ```text
   /war soldier add [攻撃側|防衛側] <プレイヤー>
   /war soldier remove <プレイヤー>
   /war soldier list [攻撃側|防衛側]
   ```

- There is no limit to the number of soldiers. 
- The roster can be handled by the attacking kings and vice-kings, the mayors and vice-mayors of defense towns, the kings and vice-kings of defense towns, the kings and vice-kings of participating countries, and the administrators. 
- Only those belonging to the country, town, or country participating in the war can become soldiers. 
- You can add ranks to `add` and Towny soldiers both during war and peacetime. 
- You cannot remove `remove` from the wartime roster. Towny's soldier rank cannot be removed during the war. It can be removed after the war ends. 
  If the administrator has `hnmtwar.admin.secession` permissions, they can remove soldiers from rosters and ranks even during wartime. 
- `/war info` shows the number of soldiers on the attacking and defending sides. 
- During war, **soldiers and those with soldier ranks** cannot leave the country or town where they are fighting with `/t leave`. You also cannot exile soldiers. This is to block the escape route from war. 
  Non-soldiers can be used to leave with `/t leave` even during wartime. 
  If the administrator has `hnmtwar.admin.secession` permissions, they can withdraw or exile even during wartime. 
- You can add new residents like `/t add`. 

Length of stay: 

- Only **soldiers** within **8 blocks** of the beacon increase by 1 per second. 
  The ball distance is judged by the distance between the sphere, including both vertical and up-down. Even directly above or below the beacon, counting is done within 8 blocks. 
- Even if the same person is near multiple beacons, count only once per second. 
- The action bar displays the seconds the ryo army took at the nearest beacon. `/war info` shows the seconds of the ryo army for each beacon I, II, III. 
- Non-soldiers do not increase their stay time near beacons. Movement is free.
- Non-soldiers can also participate in battle. However, whether defeated or defeated, it does not count toward battle results, stay time, or MVP. How much third-party interference is allowed is up to the management's discretion. 
- Spectators and those who are dying are not counted. 
- If a person remains motionless near a beacon for **more than 60 seconds**, it is considered abandoned and not counted. Simply changing direction is considered moving. This can be changed in the settings `war.siege.afk-seconds`. 
- The more soldiers on the same side on the same beacon, the less the bonus per person becomes. The first **3 people** are full-pay, the next group is halved, and the next is one-third (`war.siege.beacon-full-soldiers`). 
- Soldiers from participating countries are added to the time spent on the side that participated in the war. 
- During the war, **soldiers defeat enemy soldiers in the war zone** and gain **60 seconds** to stay on the defeated side. 
  The opponent's stay time does not decrease. When defeated, the chat shows which side you were credited to. 
  Between the same two people, after giving once, **60 seconds** will not be given again (`war.siege.kill-pair-cooldown-seconds`). 
  Even if a non-soldier is defeated, neither the duration nor the MVP increases. 
  The log when defeated is in the form `倒した人-⚔→倒された人 (ATK +60s)`. 
- The war situation can be checked on the war zone bar, action bar, the `/war info` screen, and Discord threads. `/war status` is a list of active wars. 
- On the Towny `/t` and `/n` screens, `(占領下)` appears for occupied towns and `(制裁下)` for sanctioned countries (and towns in that country). 

### 2.5 Rounds and Wins and Losses

- When battle time comes, a siege for battles that have not yet begun will automatically begin. 
  Even if you forget to start the operation, you can fight once the war has started. 
- Each battle lasts as one round. 
- During battles, the action bar displays the round, remaining time, the name of the nearest beacon you saw from your perspective, arrow, and distance. 
- When the battle ends, the side with the most {Flags Captured** wins that round. 
- If the number of captured items is the same, the side with the most overall stay time wins. If the total time is the same, the **defending side** wins. 
- Even if defeated in a war zone, you will not take damage for **5 seconds** after respawning. This is to avoid spawn kills immediately after respawn (`war.siege.respawn-invulnerability-seconds`).
- If the total number of defending soldiers, civilians, or kings within the beacon range during that round is less than a certain amount, the attacking side wins by default. 
  Decisions are made based on the total number of seconds spent within the beacon range during the round, and the default is **less than 60 seconds**, resulting in a default win (`war.siege.walkover-min-presence-seconds`). 
  Even if you are not registered as a soldier, you count as long as the residents of the defense town are within beacon range. 
  Even just being online for a moment is unavoidable by default. 
  If a soldier declares war on a town with no registered soldiers, a warning will be issued at the time of declaration. If set to 0, it will not be declared a bye (`war.siege.walkover-when-defender-absent`). 
- Out of 7 rounds, the side that wins the first 4 rounds wins the war (first to 4 points). 
- Soldiers with the highest number of kills will be announced as MVPs at the end of the round and at the end of the war. 
- The outcome when the attacker wins changes depending on the purpose of the war (2.1). 
  Conquest means occupation and plunder; plunder means money and supplies; sanctions mean sanctions on the other country; liberation means lifting the occupation. 
- If the defender wins, occupation or looting does not occur (status quo). 
- Either king or mayor can surrender at `/war surrender`. The side that surrenders loses, and the war ends immediately. 
  If the defender surrenders, the attacker occupies and loots. The plunder amount can be changed to `war.surrender.plunder-rate` (default 0.7). 
- If both sides agree, the match can be made a draw with `/war peace`. One party proposes, and the other accepts it with `/war peace` within **10 minutes**. 
  There is no occupation or looting. 
- Peace proposals are saved. Even if the server restarts after the proposal, you can accept it within 10 minutes. 

### 2.6 War Zones

From the time the war is approved until it is settled, the next location will be the **War Zone**. This applies even outside of battle time. 

- Locations within **12 chunks** from the outlines of the attacking and defending towns (and participating countries). 
  Even if a defense town belongs to a country, other towns in that country will not enter. 
- When entering a war zone, `[HNMT-WAR]現在、戦争地域に侵入しています！` appears in the chat.
You only leave once when you enter the area. If you leave and then re-enter, you will exit again. 
- **During battle**, items cannot be discarded inside the war zone. Items cannot be discarded outside of battle hours. 
  Even if defeated, you won't drop any items, leaving your possessions and experience level behind. 
  The same applies to non-soldiers. Non-soldiers do not count as war time or MVP. 
- In war zones, a battle status bar appears at the top of the screen. 
  You will get an approximate ratio of attackers and defenders and which side is superior. 
- The color of the bar changes depending on the dominant side. If the attacker is dominant, it is red; if the defender is dominant, it is green; if the score is tied, it is white. 

In the defending town during battle, the handling of blocks changes. 

- During battles (while the round is in motion), you cannot place or break blocks in all of the defending town's territory. 
- Beacons, iron blocks, and colored glass cannot be broken even in the wilderness. They do not disappear even when exploding or using pistons. 
- During battles, you cannot place or break beacons within **8 blocks**. This prevents tactics that enclose beacons with walls. Can be changed in setting `war.siege.banner-build-radius-blocks` (disabled at 0). 
- Residents of Defense Town can harvest and plant crops even during battles (`war.siege.allow-defender-farming`). 
- Operations such as chest levers, buttons, and doors are not stopped by this plugin. This is according to Towny's permissions. 
- The Roadstone cannot be directly broken and will not disappear even in an explosion. 
- During war, you cannot spawn in enemy towns or countries with `/t spawn` / `/n spawn`. 
- During battles, soldiers in the war zone cannot leave or return to the battlefield in `/home`, `/tpa`, `/back`, `/spawn`, `/t spawn`, etc. (`war.movement.deny-teleport-commands-during-battle`). 
- During battles, soldiers in war zones cannot use Enderpearl Chorus, Fruit, and Eritra (`war.movement.deny-elytra-during-battle`). 
- In war zones during battle, you cannot use all TNT, End Crystals, or Explosions. The terrain around beacons also does not disappear from explosions. 
- On servers with CoreProtect, **after each battle**, the terrain around the beacon is restored to its pre-battle state (`war.restore.enabled`, default radius of 8 blocks). 
  The only changes to be restored are the changes made by the soldiers during the **battle**.
Waiting times from declaration to battle and changes between battles are not undone. 
  Farms and buildings of people not involved in the war will not be returned even if they are within range. 
  Rounds that were interrupted due to server stopping will also be returned the next time they start. 

### 2.7 Compass

There is no compass for war. Beacon locations are confirmed in the actual beacon, battle bar, or Discord battle situation. 

### 2.8 Plunder and Exploitation

- Declaring war costs money. **Enemy town chunks × 70** are held from the attacking country's treasury (`war.declaration.cost-per-chunk`, invalid at 0). 
  The funds you receive are not thrown away. If the attacker wins or draws, the money is returned to the attacking country; if the defender wins, payment is made to the defending town (or the defending country in a war where the country is defended). 
  If the defending side wins, participation rewards are also shared with the defending country as well. 
- When the attacking side wins, transfer **40** per plot from the defeated town to the attacking country (when the economy is active). 
- The plunder amount when the attacker wins by surrender is multiplied by `war.surrender.plunder-rate`. The default is 0.7 (70% of normal). 
- If the winnings are set, when the attacking side wins, payments are made from the defeated town to the attacking country (`war.victory.gold`, default is 0). 
- Plunder and part of the winnings are divided among the countries that joined the attack (`war.reward.participant-share`, default 0.2). 
- The amount taken remains in the "Exploitation Ledger." 
- The exploitation rate is viewed as **amount taken from the same counterparty ÷ the other party's assets** over the last 30 days.   
  If the opponent's assets are small, divide by the lower limit of 10,000. 
- Stages are based on the exploitation rate: 

| Exploitation rate | Stages | Effect |
|---|---|---|
| Over 15% | Caution | Warning Appears |
| Over 30% | Alert | Warning Issued |
| Over 50% | Arrogance | New declarations of war are prevented |

You can view the exploitation status of your own country at `/war exploitation`.

---

## 3. How to Use the Features

### 3.1 Lodestone

The king of the country can place a lodestone on a plot in the capital.

- `/war lodestone place` … Place on the block you are looking at
- `/war lodestone status` … Check the status
- `/war lodestone remove` … Remove

Conditions for placing:

- Must be the king of the country
- Must be a plot in the capital town
- Must have space above the block being looked at (look slightly ahead on the ground, not at your feet)
- Only one per country. Replacing it will remove the previous one.

Effects (during battles, when the country is at war, and when the town is not occupied):

| Target | Effect |
|---|---|
| People from countries fighting on the same side (own country and allied countries) within town territory | Resistance I, Regeneration I |
| Others within town territory | Weakness I, Mining Fatigue I, Glowing I, Nesting I |

- Effects are reapplied every few seconds. They disappear when leaving the town.
- Stops when the town is occupied.
- Also stops when the country is not at war or it is not battle time.
- Lodestones cannot be destroyed directly, nor do they disappear even with explosions.  

### 3.2 Call to Arms  

The king of a country at war can invite a neutral country to join their side.  

1. The king executes `/war call <国名>`.  
2. The king of the invited country confirms the request with `/war call list`.  
3. Join with `/war call accept <要請ID>`, decline with `/war call decline <要請ID>`.  

- Requests are valid by default for **720 minutes (12 hours)**.  
- By default, up to **3 countries** can be added to one side.  
- When joining, the temporary allied or enemy relationships are set. Relationships revert to normal when the war ends.  
- Residents of the joining country, if near a beacon, will also have the time on that side counted.  
- Request IDs appear with tab completion.  

### 3.3 Occupation and Rebellion  

- If the attacking side wins, they **occupy** the towns of the defending side.  
- Occupation is the occupied state within the plugin; the country affiliation in Towny does not actually change.  
- During occupation, the following occurs:  
  - A tax of **1 per plot per day** is paid to the occupying country (when the economy is enabled; collected on the new Towny day).  
  - The town’s lodestone stops functioning.  
  - The town mayor can start a rebellion after a certain period.  
- Rebellions can start by default **72 hours after occupation**.  
- Rebellion procedure:
1. The mayor of the occupied town will execute `/war revolt` at the time of the battle.
2. A war to attack the nearest town of the occupying country begins, and the siege will start automatically.
3. If the rebels win, they gain independence from the occupation.
4. If the rebels lose, the next time they can initiate it is **24 hours later**.
- Using `/war occupation`, you can see which towns are occupied and the time until the rebellion.
- The administration can release the town from occupation using `/war occupation clear <町>`.

### 3.4 Battle Status Bar and Action Bar

When you are in a war zone, a battle status bar appears at the top of the screen.

Displayed items:

- Name of the attacking country and approximate percentage
- Name of the defending country and approximate percentage
- Which side is dominant (attacking side dominant / defending side dominant / tied)
- Color of the dominant side (attacking side is red, defending side is green, tie is white)

Percentages are approximated by adding the number of rounds won and the number of beacons held in the current round.
The bar also shows the number of beacons held, such as "Beacon Attack 2 - 1 Defense".
The bar disappears when leaving the region.

During the battle, the following appear on the action bar at the bottom of the screen:

- Current round / total rounds
- Remaining time
- Name, arrow, and distance of the nearest beacon based on the direction you are facing

The action bar may be replaced by other displays (such as current location). Even then, to ensure the nearest beacon does not disappear, the name, arrow, distance, and Ryo army's seconds of the nearest beacon will also be displayed **above the battle status bar**. During a battle, the action bar is refreshed every tick, so it takes priority over Towny's current location notifications. It will be displayed even if you are outside the war area, as long as you are participating in that war. On squaremap, only the outline of the war area is displayed. The locations of the beacons are not shown.



### 3.5 Battle Status Screen

You can view the battle status in a chest-like screen with `/war info` or `/war info hud`.

- Each ongoing battle is listed as an individual item.

- It shows rounds, number of wins, time spent, percentage of dominance, number of beacons, number of beacons controlled, and remaining time.
- The top three players in terms of kills (MVP candidates) are displayed.
- Items cannot be moved. They disappear when closed.


### 3.6 Applying via Discord

1. Press the "Apply" button on the "War Application" channel.
2. Enter the following items:
   - Your country
   - Your MCID
   - The town you are attacking
   - The MCID of the town's mayor
   - Purpose of the war (Conquest / Plunder / Sanction / Liberation)
3. An application thread will be created on the forum. The tag will be **Pending Application**.
4. The administration will press "Approve" or "Reject".
5. If approved, `/war declare` will be executed on the game side.
- Success: "You have declared war. We are starting a war." will be displayed, and the tag will change to **During War**. 
   - Failure: "Failed to declare war (please check distance, residents, and battle time)" will be displayed. 

The thread tags are **Pending / Rejected / Approved / In War / Closed**. 

### 3.7 Discord Situation

Bots post battle updates on Discord's management channels. 
The following content also appears from `1.25.0`. 

- **Battle Schedule**: Start time, end time, and remaining time of the next match
- **Beacons**: The number of beacons per round and the number held by the attacking and defending sides.

The content is the same as the in-game battle status bar, action bar, and `/war info`. 
Outside battle time, there is time remaining until the next battle. 

The `status.json` that forms the basis of the post is intended to connect the bot with the Minecraft server. 
Only the management handles the slogans used for reading and writing. 

### 3.8 Match Results

- In `/war stats [戦争ID]`, you can see the top 10 enemies in that battle by number of defeats and deaths. 
  If you omit the ID, you will see the battle you are participating in. 
- After the match ends, **win/loss, score, MVP, number of beacons per round, and duration stay** are shown in a single image, 
  You can send it to Discord (management settings). The image will also remain on `plugins/hnmt-war/results/`. 
- Appearance can be checked in `/war result test` (admin permissions). 
- Results are saved, so even if you restart the server, your MVP and kill count will not disappear. 

---

## 4. Command List

`/war` can be used by everyone. Commands for administrators require permissions.  
Commands and arguments can be tab-completed.  

### 4.1 Basics  

| Command | Permission | Description |  
|---|---|---|
| `/war` or `/war help` | None | Displays a list of commands |  
| `/war status` | None | List of ongoing wars (country name, status, ID) |  
| `/war info` (`/war info hud`) | None | View the war status in a chest-like screen (players only) |  
| `/war soldier add [攻撃側\|防衛側] <プレイヤー>` | None (king, vice-king, mayor, vice-mayor of the side) | Add to the soldier roster (can be done during war) |  
| `/war soldier remove <プレイヤー>` | None (responsible person of the side. Admin is `hnmtwar.admin.secession`) | Remove from the soldier roster (only admins during war) |  
| `/war soldier list [攻撃側\|防衛側]` | None (responsible person of the side) | List of soldiers. If a side is specified, the soldiers of that war |  
| `/war surrender` | None (king, mayor of the side) | Surrender and end the war |  
| `/war peace [accept\|decline]` | None (king, mayor of the side) | Propose, accept, or reject peace (proposal expires in 10 minutes) |  
| `/war occupation` | None | List of occupied towns and time until rebellion |  
| `/war exploitation` | None (belongs to a country) | Status of exploitation in your own country |  
| `/war stats [戦争ID]` | None | Top 10 in war achievements (number of kills/deaths) |  
| `/war session` | None | Whether currently in battle, and time until the next one |  

### 4.2 Running Wars (Admin)  

| Command | Permission | Description |  
|---|---|---|
| `/war declare <攻撃国> <防衛町> [目的]` | `hnmtwar.admin.declare` | Record a declaration of war (purpose: conquest/looting/punishment/liberation) |  
| `/war end <戦争ID>` | `hnmtwar.admin.end` | End a war |
| `/war siege start <防衛町>` | `hnmtwar.admin.siege` | Start the siege (only during the battle time) |
| `/war siege stop` | `hnmtwar.admin.siege` | Stop the Moving Siege |
| `/war session start` | `hnmtwar.admin.session` | Start Your Battle Time Now |
| `/war session stop` | `hnmtwar.admin.session` | End the Battle Time Now |
| `/war occupation clear <町>` | `hnmtwar.admin.occupation` | Lifting the Town Occupation |
| `/war sanction list` | `hnmtwar.admin.sanction` | List of Countries Under Sanctions |
| `/war sanction clear <国>` | `hnmtwar.admin.sanction` | Lifting National Sanctions |
| `/war doctor` | `hnmtwar.admin.doctor` | Setting Discrepancies or Listing Dangerous Values |
| `/war result test` | `hnmtwar.admin.result` | Test Submit Result Images |

### 4.3 Using in Towns and Countries

| Command | Permissions | Content |
|---|---|---|
| `/war lodestone place` | None (King of the Country) | Place the Roadstone on the block you are watching |
| `/war lodestone status` | None (Country Affiliation) | Condition of the Roadstone |
| `/war lodestone remove` | None (King of the Country) | Remove the Roadstone |
| `/war call <国名>` | None (King of a country at war) | Request to join the war with a neutral country |
| `/war call list` | None (Country Affiliation) | List of Received Requests |
| `/war call accept <要請ID>` | None (King of the requested country) | Join the battle |
| `/war call decline <要請ID>` | None (King of the requested country) | Refuse to participate |
| `/war revolt` | None (Mayor of the occupied town) | Rebel against the occupying country (only during the time of battle) |

### 4.4 Permission Nodes

| Node | Default | Content |
|---|---|---|
| `hnmtwar.admin.declare` | op | Record of declaration of war |
| `hnmtwar.admin.end` | op | End of war |
| `hnmtwar.admin.siege` | op | Start/stop of a siege |
| `hnmtwar.admin.occupation` | op | Lifting of occupation |
| `hnmtwar.admin.sanction` | op | List/revocation of sanctions |
| `hnmtwar.admin.session` | op | Forced start/stop of battle time |
| `hnmtwar.admin.soldier` | op | Addition of soldiers (as admin) |
| `hnmtwar.admin.secession` | op | Leave/expel/remove soldiers even during war |
| `hnmtwar.admin.movement` | op | Ignore teleportation/Elytra restrictions for soldiers during battle |

### 4.5 Tab Completion

The following suggestions appear. **Commands requiring admin privileges will not appear for those without permission.**

- `/war` … Subcommands (only those with permission)
- `/war declare` … King: town name and purpose, Admin: country name followed by town name and purpose
- `/war end` … ID of ongoing wars (admin only)
- `/war siege start` … Town name (admin only)
- `/war info` … hud
- `/war soldier add` … Attacking/defending side / online player names
- `/war soldier remove` … Online player names
- `/war soldier list` … Attacking/defending side
- `/war session` … start / stop (admin only. Those without permission see only `/war session`)
- `/war call` … list / accept / decline / country name
- `/war call accept`・`decline` … request ID received
- `/war lodestone` … place / status / remove

---

## 5. Administrative Procedures

### 5.1 Accepting a Declaration of War

1. Check the application thread on Discord. The attacking country and **defending town** are listed.
2. If there are no issues, click "Approve."
3. The bot sends `/war declare <攻撃国> <防衛町>` to the game side.
4. The results will appear in the thread. If it fails, check distance, residents, other wars, and town name.

### 5.2 Starting a Siege

When it is time for battle, any war that does not yet have a siege will automatically begin in the defending town.
If you want to restart or specify a location, designate the defending town.

```text
/war siege start <防衛町>
```

- The town must be the defending town for the current war.
- You must be able to place 3 beacons in the 1–2 chunks outside the defending town.
- If no preparation period has been set since the declaration of war, you can start immediately.

Once it begins, beacons are placed outside the defending town, and Round 1 starts.

### 5.3 Checking the Battle Status

```text
/war status
```

- The attacking country, defending town, status, and war ID are displayed.
- Detailed rounds, duration of stay, beacons held, and soldiers can be checked on the `/war info` screen.
- You can also check via the battle bar, action bar, `status.json`, and Discord threads.
- On the Discord admin channel, the start and end times of the next battle and the number of beacons are displayed.

### 5.4 Progressing the Round

- If according to the schedule, the round is finalized when the battle time ends.
- For tests or progress adjustments, it can be forcibly switched in the next step.

```text
/war session stop    # このラウンドを終える
/war session start   # 次のラウンドを始める
```

### 5.5 Ending the War

- It automatically ends when one side wins 4 rounds first.
- If stopping midway, check the war ID and execute the next step.

```text
/war end <戦争ID>
```

### 5.6 Changing Settings

Edit `plugins/hnmt-war/config.yml`.
**There is no command to reload settings. Please restart the server.**

:::note
If set to `war.session.enabled: false`, battles will not start according to the schedule.
Administrators start with `/war session start` and end with `/war session stop`.
:::
### 5.7 Saving Records

Records of battles, occupations, participation, loadstones, and exploitation are collectively saved in SQLite of `plugins/hnmt-war/hnmt-war.db`.
Do not delete or move this file while it is running.

:::note
YAML files such as `wars.yml` used up to `1.0.0` are moved to SQLite on the first startup.
Do not delete the YAML; leave it as a backup. Do not edit the YAML after migration.

If the YAML is corrupted, the plugin will stop without moving anything.
After correcting the file names and locations shown in the log, start again.
:::
---

## 6. List of Settings

These are the main default values.

| Item | Established | Content |
|---|---|---|
| `war.declaration.max-distance-chunks` | 32 | Distance to Declare War (Chunks) |
| `war.declaration.exclude-conquered-towns` | true | Do not use occupied towns as footholds |
| `war.declaration.cost-per-chunk` | 70.0 | Declaration cost (number of chunks in the opposing town × this amount). Refund or payment to the defender based on win or loss |
| `war.soldier.rank-name` | soldier | Rank names for Towny treated as soldiers (attacking country is national rank, defending towns are town rank) |
| `war.preparation.hours` | 0 | The preparation period (time) from declaration of war to the start of a siege. Don't wait at zero |
| `war.surrender.plunder-rate` | 0.7 | Percentage of loot when the attacker wins by surrender (as usual in 1.0) |
| `war.victory.gold` | 0.0 | Win paid from the defeated town when the attacker wins (void if zero) |
| `war.reward.participant-share` | 0.2 | The Proportion of Looting and Prize Money Divided among the Attacking Participating Nations |
| `war.sanction.days` | 3 | Number of days to declare war or halt participation due to sanctions |
| `war.restore.enabled` | true | When CoreProtect is available, restoring terrain after battles |
| `war.restore.radius-blocks` | 8 | Terrain Reset Radius Around the Beacon. Only changes to soldiers during battle are affected |
| `war.peace.proposal-minutes` | 10 | Time to Accept Peace Proposals (minutes) |
| `war.siege.afk-seconds` | 60 | Seconds in which immobile people do not count as their stay time (invalid if zero) |
| `war.siege.banner-build-radius-blocks` | 8 | Radius to stop building around beacons during battle (void at 0) |
| `war.siege.kill-pair-cooldown-seconds` | 60 | Number of seconds before the kill bonus is granted again between the same two (invalid at 0) |
| `war.siege.allow-defender-farming` | true | Allowing residents of Defense Town to harvest and plant crops |
| `war.siege.respawn-invulnerability-seconds` | 5 | Number of seconds you take no damage immediately after revival (void at 0) |
| `war.siege.walkover-when-defender-absent` | true | Rounds where defending soldiers and civilians do not stay within the beacon range are awarded a bye for the attacking side |
| `war.siege.walkover-min-presence-seconds` | 60 | Number of seconds defenders’ soldiers/residents need to stay within beacon range to avoid an automatic victory (0 means no automatic victory) |
| `war.siege.beacon-full-soldiers` | 3 | Number of soldiers per beacon to get full points. If exceeded, it decreases (0 means no decrease) |
| `war.region.item-drop-only-during-battle` | true | Restrict item dropping only during battle |
| `war.movement.deny-teleport-commands-during-battle` | true | Prevent soldiers from using `/home` `/tpa` `/back` etc. in war zones during battle |
| `war.movement.deny-elytra-during-battle` | true | Prevent soldiers from using elytra in war zones during battle |
| `war.siege.rounds` | 7 | Number of rounds |
| `war.siege.banner-count` | 3 | Number of beacons (rounded up to a multiple of 3) |
| `war.siege.banner-spacing-chunks` | 3 | Minimum distance between beacons (chunks) |
| `war.siege.dwell-radius-blocks` | 8 | Radius (blocks) for counting dwell time |
| `war.siege.kill-bonus-seconds` | 60 | Dwell time (seconds) granted when a soldier defeats an enemy soldier |
| `war.session.enabled` | true | Use the timetable |
| `war.session.auto-siege-start` | true | Automatically start a siege at battle time |
| `war.session.timezone` | `Asia/Tokyo` | Time zone for the clock |
| `war.session.duration-minutes` | 60 | Length of one battle |
| `war.call.request-window-minutes` | 720 | Validity period for participation request |
| `war.call.max-allies-per-side` | 3 | Maximum number of participating countries on one side |
| `war.lodestone.only-during-battle` | true | Make lodestones effective only during battle |
| `war.lodestone.interval-ticks` | 40 | Interval to reapply effects |
| `war.exploitation.window-days` | 30 | Period to monitor exploitation |
| `war.exploitation.notice-ratio` | 0.15 | Warning rate |
| `war.exploitation.warn-ratio` | 0.30 | Alert Rate |
| `war.exploitation.pride-ratio` | 0.50 | Rate of Arrogance |
| `war.exploitation.asset-floor` | 10000 | Lower Asset Limits |
| `war.plunder.amount-per-plot` | 40 | Looting Amount per Plot |
| `war.occupation.enabled` | true | Occupy |
| `war.occupation.revolt-available-after-hours` | 72 | Time Until Rebellion Can Be Done |
| `war.occupation.revolt-retry-hours` | 24 | Waiting Time After Losing a Rebellion |
| `war.occupation.tax-per-plot` | 1.0 | 1 plot · daily occupation tax |
| `war.hud.enabled` | true | Display the war zone situation bar |
| `war.hud.interval-ticks` | 20 | Match Status Bar and Interval for Retrying Region Checks |

`war.bridge` is an integration with the Discord bot. The management sets it up. 

---

## 7. When in trouble

| Symptoms | Things to Check |
|---|---|
| Cannot declare war | Are the attacking country and the defending town within 512 blocks? Are the country and town names correct? Is there a town that can serve as a foothold for the attacking country? Is one of them at a different war? Is the attacking country "arrogant"? Is it not the king? Is there a declaration of war fund in the national treasury |
| Losing even though you hold the beacon | The holding side is determined by the duration each beacon stays. If the number is tied, the total stay time is the same; if the same is true, the defender |
| Losing even though you hold the beacon | The holding side is determined by the duration each beacon stays. If the number is tied, the total stay time is the same; if the same is true, the defender |
| Cannot declare war (cost) | Does the attacking country's treasury have a balance of "enemy town chunk count × 70" or more |
| Unable to declare war (sanctions) | Is the attacking country under sanctions? Sanctions are set for three days, and no declaration or participation in war is allowed |
| Unable to participate (sanctions) | Is the country trying to join the war currently under sanctions? |
| Losing without defenders | If the total number of defending soldiers and residents within the beacon is less than `war.siege.walkover-min-presence-seconds` (default 60 seconds), the attacker wins by default. Even if not soldiers, residents of the defending town count. If there are zero soldiers, a warning is issued upon declaration of war |
| The terrain does not return even after the war | Is CoreProtect installed? Is `war.restore.enabled` true? Is it within `war.restore.radius-blocks` of the beacon? Only changes made by soldiers during battle are reverted |
| The siege hasn't started | Is it the time for battle? Is that town a defense town? Can you place three beacons 1–2 chunks outside the defense town? Has the siege already not been triggered? If `war.preparation.hours` is set to a value greater than 0, has that time passed |
| Cannot surrender | The king or mayor on that side. Hasn't the war already ended |
| Cannot make peace | Whether it is the king or mayor of that side. Is the proposal within 10 minutes? Are you not approving your own proposal yourself |
| The beacon is not where expected | It is selected from the wilderness 1–2 chunks outside Defense Town, at least 3 chunks away. The location changes each round |
| Stay time does not increase | Whether within 8 blocks of the beacon (including above and below). Whether in battle. Whether registered as a soldier. Whether not a spectator or dead. Whether the round is in progress |
| Cannot add soldiers | Is it the king, vice king, mayor, or vice mayor of that side? Is the person being added a resident of that side? Are they online? Does the Towny soldier rank name match the settings? |
| Cannot remove soldiers | Cannot remove from the roster during the war. Soldiers' ranks in Towny also cannot be removed during the war. They can be removed once the war ends. Administration can remove them during the war with `hnmtwar.admin.secession` |
| Cannot do `/t leave` | That town is at war, and you are either a soldier or have a soldier rank. If you are not a soldier, you can get out. The administration can解除able with `hnmtwar.admin.secession` |
| `/n leave` cannot | That town is in the middle of a war. The town cannot leave the country until the war ends |
| `/home` `/tpa` `/back` cannot be used | During a battle, you are registered as a soldier within the war zone. Cannot be used until you leave the war zone |
| Elytra and Ender Pearls cannot be used | Soldiers in the war area during a battle. Cannot be used until leaving the war area |
| TNT and End Crystals cannot be used | In war zones during battles, TNT, End Crystals, and all explosions are prohibited |
| Even if defeated, the stay time does not increase | Between soldiers? Aren't they on the same side? Are they in a war zone? Haven't they been defeated by the same opponent again within 60 seconds? |
| Cannot place or break blocks | Is it not the territory of the defending town during a battle? Is it within 8 blocks of a beacon? Harvesting and planting crops are exceptions. Check switch permissions with Towny |
| Cannot place a lodestone | Is it the king of the country? Is it a plot in the capital? Is there space above the block you are looking at |
| The lodestone does not work | Is it during a battle? Is that country at war? Is the town not occupied? |
| Cannot rebel | Mayor of an occupied town? Has it been 72 hours since occupation? Time for battle? Are there other wars? |
| Occupation tax not deducted | Is the economy effective? Is there a balance in the town's account (if you can't pay, it will be logged) |
| Tag returns even though approved on Discord | The game's declaration of war has failed. Check the thread's "Declaration Could not be declared" |
| The war is not over | You need to take 4 rounds first. Operation ends with `/war end <ID>` |

---

## 8. Confirmed and unconfirmed matters

Up to `1.8.0`, this was confirmed on the local test server and Discord. 

### Verified

- Chat sentences start with `[HNMT-WAR]`
- When the battle time begins, the coordinates of the moving siege location, round beacon, are displayed.
- On the outer 1 to 2 chunks of the defense town, 3×3 iron blocks, beacons, and colored glass stand
- If the attacker is in the lead, it turns red; if the defender does, it turns green; if the score is tied, it turns white.
- When the round changes, the beacon's location moves to a different wilderness
- Beacons and iron blocks do not disappear from players or explosions
- Only soldiers can stay near beacons for longer time
- When a soldier defeats an enemy soldier in the war zone, the defeated side gains 60 seconds (the number of enemies does not decrease).
- Even if a non-soldier is defeated, it does not count toward the battle record or MVP awards
- The king can declare war on `/war declare <防衛町>`
- Can declare war even on towns without government affiliation
- Other towns in the defense town country do not enter the defending side or the war zone.
- You can add soldiers, but deletion during the war is refused
- When entering a war zone, `[HNMT-WAR]現在、戦争地域に侵入しています！` appears once  
- If you exit and re-enter the war zone, the chat appears again  
- Inside the war zone, you cannot drop items, and even if you are defeated, your belongings remain  
- Outside the war zone, you can drop items, and when defeated, your items fall  
- Inside the war zone, a war status bar appears at the top of the screen  
- The war status bar shows the approximate ratio of attackers to defenders, and which side is dominant  
- If the attacking side is dominant, the bar is red; if the defending side is dominant, it is green; if tied, it is white  
- As the duration of stay increases, the ratio on the bar changes  
- During the war, you cannot `/t spawn` to enemy nations  
- Settings and language files from version 1.3.0 can be migrated to the format of 1.8.0 (local server)  
- During battle time, a siege that is not part of the war automatically begins  
- In defeat reports, it shows which side gained how many seconds  
- MVPs are announced at the end of rounds and at the end of the war  
- `/war info` opens the war status screen, showing round, stay duration, dominance, beacons, top 3 players, and remaining time  
- Declaration of war is notified to everyone on the server  
- In the squaremap 1.3.12 map, the outline of the war zone appears (local server). Beacon locations do not appear  
- Seven YAML files are migrated to SQLite without changing the count or content (local server and unit test)  
- Even after restarting post-migration, YAML files are not reloaded  
- If there is a corrupted YAML, migration does not occur, and the YAML is not overwritten (unit test)  
- If writing multiple tables fails midway, none of the tables are reverted (unit test)
- Tab completion (subcommands, country names, town names, request IDs)  
- Declaration of war (success and execution from Discord)  
- Three beacons standing at least three chunks apart  
- The color of glass for each beacon changes, and when reversed, the color also changes (implementation verified)  
- Beacons disappear at the end of each battle, and blocks removed for the beacon are restored (implementation verified)  
- In `/war info` and the action bar, the seconds for ryo army of each beacon are displayed (implementation verified)  
- Stay time increases by person × seconds  
- Hiding directly under the beacon 20 blocks down does not increase stay time (3D 8 blocks)  
- Time is not counted while spectating or dead  
- The stay time of participating countries is also added  
- Participating countries receive the ally effect of the lodestone  
- Round victories and defeats: ties go to the defending side, first to 4  
- Even if a beacon is removed during a round, another beacon is placed in a different location in the next round  
- If the round ends while stopped, redo without assigning victory or defeat  
- `war.session.enabled: false` makes `session start` / `stop` effective  
- Do not start the siege if fewer than three beacons can be placed (unit test)  
- Refuse block placement/destruction during battle  
- Battle status bar in the war zone  
- Lodestone effects, stopping, and indestructibility  
- Occupation, rebellion, independence
- Records of plunder, display of exploitation  
- Suspension of sieges, end of war  
- Discord application → approval → declaration of war → thread update  

### Confirmation status for 1.11.0  

- Confirmed that `1.11.0` starts on the plugin test server and updates to setting schema 29 and language 23.  
- On a server with CoreProtect, confirmed the detection of coordination and the log for ‘Restoring terrain after war’.  
- Unit tests for beacon occupation, decrement, uncontested victories, and costs have passed.  
- Progress of rounds, TNT prohibition, and CoreProtect rollback on actual players will be confirmed next.  

### Unconfirmed  

- Failure of war declaration due to distance (unit test only)  
- Actual transfers on a server with economy (test server does not have economy)  
- Battles starting at scheduled times  
- Switches (levers/buttons) functioning according to Towny permissions  
- Daily collection of occupation tax (`townyadmin newday` has not been rotated)  
- War declaration stopping due to “arrogance” (unit test only)  
- Refusal of item dropping with Q key (not confirmed locally)  
- Visibility of the beacon's original light; no other thick light beams appearing (checked with colored glass blocks)  
- Action bar visibility on actual clients (server-side sending is implemented)  
- Squaremap display when war is active on the plugin test server (confirmed on the same 1.3.12 locally)  
- Specifying a defending town in the Discord application form (form updated, actual operation unconfirmed)
- In the defense of a town without a nation, friendly and enemy relations with the participating countries return to normal after the war  
- The load of staying time when there are many soldiers  
- In real terrain with unevenness, the beacon settles in a flat area  
- The side holding two beacons wins the round  
- Decrease in the number of people in the beacon, automatic victory for the defending side if absent  
- Teleportation and Elytra stop only within the war zone  
- TNT, End Crystals, and explosions are prohibited  
- CoreProtect rollback restores only the intended range on actual terrain  
- Declaration costs, victory rewards, and distribution to participating countries operate according to the real economy  
- Migration time with large real data and one transaction in actual operation at the end of the war  

---

## 9. Notes

- This plugin is for Hinomoto Server only. Do not release its settings, texts, or specifications externally.  
- All text appearing in chat starts with `[HNMT-WAR]`. It does not appear on the battle status bar.  
- Implementation on the live server is done by the administration.  
- Test country names (such as TestNationA) and test wars are not used in production.
