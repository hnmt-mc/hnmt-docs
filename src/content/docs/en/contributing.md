---
title: ✍️ Participate in editing guides
description: For those using GitHub for the first time, we will guide you from correcting and adding articles to creating PR and publishing.
---

If there are any parts that are difficult to understand, or if there are any ways to use them that you would like to introduce, please let us know! \
You can edit texts from your browser without having to install any development software on your computer.

## Will it be published immediately after editing?

**Editing alone will not publish it**\
After submitting the change proposal, the management will review the content and then reflect it in the official guide.

| Operations | General Editor |
| --- | --- |
| Read guides and sources | Can |
| Correct the text in your own copy | You can |
| Send a revised proposal via PR | Yes, you can |
| Comment on PR | You can |
| Reflect PR in official guide | Not possible |
| Change public settings and permissions | Not possible |

**humisan**, the person in charge of publishing, will update the official guide.
Changing public settings and permissions is the responsibility of the administrator.

No need to pass merge permissions to general editors\
PR and automatic checks are mandatory for `main`, and the people who can reflect are limited to `humisan`

:::note[Public guide and site source are separate]
In this step, you will edit Public's [hnmt-docs](https://github.com/hnmt-mc/hnmt-docs)\
No need to open private repositories for top sites
:::

## Know the language of GitHub

| Words | What they mean in this guide |
| --- | --- |
| Repository | A place to store guide texts and files |
| Fork | Create a copy for editing in your own account |
| Branch | Separate work area for each change |
| Commit | To save your modifications and keep a record of your changes |
| PR (Pull Request) | A proposal to send to the management saying "Please adopt this change" |
| Review | Check the proposed content |
| Merge | Incorporating suggestions into a formal guide |
| `main` | The branch that is the source of the currently published guide |

You don't have to remember everything before you start! \
If you are unsure, please refer to this table and steps.

## Fix an existing article

### 1. Open the article to edit

Click **Edit Page** below the article you want to fix\
The article's file will open on GitHub.

If you don't have a GitHub account, create one and log in\
No paid plan is required to join the guide

### 2. Make your own editorial copy

When editing for the first time, you may be guided to create a fork\
Make a copy to your account using a button such as **Fork this repository**

If you already have a fork, you can use a copy of it\
If the editing screen does not open, press **Fork** on [Original repository] (https://github.com/hnmt-mc/hnmt-docs) to create it, and open the corresponding file from your copy.

### 3. Edit the text

Edit from the pencil button (**Edit this file**)\
The part surrounded by `---` at the beginning is the article name and description settings.

If you only want to correct the text, please leave the setting part and edit the main text\
**Preview** allows you to check the display of headings, bullet points, and commands.

### 4. Save changes

<strong>Commit changes…Press </strong> and write the changes briefly in Japanese.

```text
スポーンへの移動手順を分かりやすくする
```

If you have the option of creating a new branch, create a branch for your changes\
Please start the name with `docs/`, like `docs/update-spawn-guide`

This save is a modification of my copy\
The official guide has not been updated yet.

### 5. Send PR

Proceed to the PR screen from **Propose changes** or **Compare & pull request**\
If you don't see it, you can create one from **Pull requests → New pull request** in your fork

Please check the destination

| Item | Selected content |
| --- | --- |
| base repository (destination) | `hnmt-mc/hnmt-docs` |
| base (target) | `main` |
| head repository (change source) | own Fork |
| compare (changed branch) | branch you worked on this time |

In the title, write ``What did you fix?'' and in the description, ``Why did you fix it?'' and ``How did you confirm it?''\
Make sure **Files changed** only includes files that you have changed.

Click **Create pull request** to send your proposed changes to management!

## Add new article

### 1. Choose where to place the article

In your Fork, open the folder that matches the contents

| Folder | Contents |
| --- | --- |
| `src/content/docs/start/` | Information for first-time participants, what to do first |
| `src/content/docs/life/` | Convenient functions such as home, movement, conversation, etc. |
| `src/content/docs/fishing/` | Fishing, rice growing, cooking and food |
| `src/content/docs/quickshop/` | QuickShop-Hikari transactions, creation, and management |
| `src/content/docs/towny/` | How to use Towny residents, land, town, and nation and commands |

### 2. Create a file

Select **Add file → Create new file**\
File names should be in `.md` format using lowercase letters and hyphens.

For example, an article that confirms the land in Towny would have a name like `towny/check-land.md`\
If the `towny/` folder is open, just enter the name `check-land.md`.

### 3. Write article name, description, and body text

`title` and `description` are required at the beginning\
The following is a short example of an existing home guide.

```markdown
---
title: 🏠 ホームを使う
description: 今いる場所をホームに登録する手順
---

よく訪れる場所を登録すると、あとから戻りやすくなります！

## 登録する

1. 安全な足場の上に立ちます
2. `/home`で管理画面を開きます
3. 解放済みのエンダーアイをクリックします

ボーダーの外など、安全でない場所には登録できません
```

In new articles, please rewrite the content to reflect the features you wish to include\
If you write down the items you select on the screen, the commands you enter, and the results after the operation, even first-time users will understand.

After saving, send the PR using the same steps as modifying an existing article\
When an article is accepted, it will be displayed in the menu according to the folder in which it is placed.

## Create a new section

"Section" includes major categories in the sidebar, minor categories within categories, and headings within articles.
Please choose the place to change according to what you want to make.

| What you want to create | Where to change |
| --- | --- |
| Large classification of sidebars such as "town and shops" | New folders and `astro.config.mjs` |
| Subcategory placed under "Convenient functions for daily life" | New folder within existing folder |
| Heading within an article | Markdown for an article |

### Add a new category to the sidebar

As an example, I will introduce the steps to create a major category called "Movement Guide".
No need to move existing folders

**1. Create your first article in a new folder**

In your Fork, select **Add file → Create new file** and enter the following name

```text
src/content/docs/travel/spawn.md
```

On GitHub, if you include the name of a folder in the file name, the folder will also be created.
This is an example input when creating from the top of the repository.

For the first article, please write the article title, description, and text.
The following is an example of entry using the instructions in `/spawn`

```markdown
---
title: 🧭 スポーンへの移動
description: 共通スポーンに戻る手順
sidebar:
  order: 1
---

`/spawn`で共通スポーンに戻れます

## 移動する

1. 安全な場所で`/spawn`を実行します
2. カウントダウンが終わるまで、その場で待ちます

待機中に動いたりダメージを受けたりすると、移動が取り消されます
```

If you add this example as is, the content will overlap with the existing spawn guide
For actual PR, please rewrite the article to match the classification you want to add.

**2. Edit the menu settings in the same branch**

Open `astro.config.mjs` at the top of the repository
Please add the following items to the list starting with `sidebar: [`

```javascript
{ label: '移動の案内', items: [{ autogenerate: { directory: 'travel' } }] },
```

- `label`: This is the name to be displayed on the menu. It can be written in Japanese.
- `directory`: Name of the folder where the article is placed. Write the name below `src/content/docs/`
- Position in the list: The order in which they appear in the menu

Simply creating a folder will not add a new category to the menu.
**Please include the first article and menu settings in the same branch/same PR**

:::caution[Please leave other settings]
`astro.config.mjs` also includes settings such as site name, public URL, search, etc.
This time, please change only the `sidebar` list and do not delete existing items.
:::

**3. Check the display and PR content**

- Does the folder name match the name of `directory`?
- Does it contain the first article?
- Is `label` an easy-to-understand name?
- Have you deleted the comma or parentheses at the end of the added item?
- Are both the article and `astro.config.mjs` included in Files changed in PR?

After that, send the PR using the same steps as normal editing.
Please also write the reason for adding it and wait for confirmation from the management.

### Create a subcategory within an existing category

For example, if you want to group "movement" in "convenient daily life functions", create a folder in `life/`

```text
src/content/docs/life/travel/spawn.md
```

The existing `life` is set to be displayed automatically, so the subcategories and articles within it will be reflected in the sidebar.
In this case, there is no need to add major classification to `astro.config.mjs`

For subcategories that are automatically generated using just a folder name, that folder name is usually the display name.
If you want a Japanese name, please write the desired name in the PR and the management will adjust it in the settings on the sidebar.

### Create a heading within the article

If you only want to separate sections within an article, add `##` or `###` to Markdown.

```markdown
## ホームに移動する

登録済みのホームを左クリックすると、移動が始まります

### 移動が取り消されたとき

安全な場所で立ち止まり、もう一度実行してください
```

`##` is a large heading, `###` is a small heading within it
It will appear in the article's table of contents, but will not become a new category in the sidebar.

## After sending the PR

1. Automatic checks check the format of links and files
2. Management will check the text and actual operations.
3. If you have any requests for corrections, please fix them and save them in the same branch.
4. Once management is merged, automatic publishing will begin
5. If the publication is successful, the article will be updated on the site

**Even if the automatic check turns green, it does not mean it has been adopted or published yet**\
General editors, please wait for confirmation of operation without performing the merge operation.

No need to recreate a new PR when making modifications\
Saving to the same branch will reflect additional changes to the open PR

## If you are in trouble

| Situation | Response |
| --- | --- |
| Can't find the edit button | Log in to GitHub and open the file in your Fork |
| "No changes" is displayed | Check that you have saved and that you have selected the correct branch to change from |
| Automatic check is red | Check the contents from the PR Checks If you do not understand, please comment on the PR |
| Unable to press merge button | This is normal for general editors The management will reflect |
| Files are conflicting | Do not force overwrite, please comment on PR and consult with management |
| The article does not change after merging | It may take some time for the publishing process to be reflected in the display. Please wait a moment and reload |

If you find it difficult to correct the text, you can just tell us from [Issues] (https://github.com/hnmt-mc/hnmt-docs/issues) what part of the article is difficult to understand!

## Things to keep in mind when writing

- Write practical procedures in language that even beginners can understand
- For operations that vary depending on permissions and settings, write the conditions.
- Short instructions should be written in a light manner, and when explanations continue, separate sentences with "." Separate paragraphs when the topic changes
- We will guide you through the steps that can be used now, and will not include comparisons with old commands that cannot be used.
- Do not post personal information, private settings or management screens, or confidential information
- When using external images or text, check whether it is okay to post them.
- Use a public display name on GitHub, and check whether your email address is set to private.

Detailed rules for confirmation and branching in the development environment are summarized in [CONTRIBUTING.md](https://github.com/hnmt-mc/hnmt-docs/blob/main/CONTRIBUTING.md)
