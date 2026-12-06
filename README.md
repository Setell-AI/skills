# Setell skills

Free agent skills for service businesses: contractors, machine shops, roofers, HVAC, electrical and other trades. Each skill does a job once with the data you give it. You don't need a Setell account.

## quote-to-cash

Paste a customer's request for quote and get a line-item quote back. When the customer goes quiet, it drafts the follow-up. When they say yes, it turns the quote into an invoice.

Try it with:

- "Quote this RFQ" (paste the email or attach the PDF)
- "Follow up on quotes I sent that went quiet"
- "They said yes. Make the invoice."

It drafts and never sends. You send. If you connect Setell, the agent can also save the job and quote in your Setell account, send the quote from Setell after you say to, and create the invoice in QuickBooks or Xero.

## Try it now, nothing to install

Copy this into a new chat in Claude, ChatGPT or Cursor. Paste your customer's email at the end and send it. Your agent reads the skill from this repo and drafts the quote.

```
Read https://raw.githubusercontent.com/Setell-AI/skills/main/quote-to-cash/skills/quote-to-cash/SKILL.md and follow it. Then quote this RFQ:

(paste the customer's email here)
```

To keep the skill so you don't paste the link each time, install it below.

## Install

This is a skill, not an MCP server. You don't need a Setell account, a key, or a config file to use it. Pick the app you use and follow its steps. Each one takes about a minute.

### Claude.ai and the Claude app (Mac, Windows, web)

Works on every Claude plan, Free included.

1. Open [claude.ai/customize/plugins](https://claude.ai/customize/plugins). In the app, click **Plugins** in the sidebar.
2. Click **Add**, then **Add marketplace**, then **Add from a repository**.
3. Type `Setell-AI/skills` in the box and pick **skills**. If the box lists other repos, ignore them.
4. A marketplace named **setell** now shows on the Plugins page. Nothing is installed yet. Click **setell**, then **quote-to-cash**, then **Add**.

You're done. The skill also shows up in Claude Code when you sign in with the same account.

### Claude Code

1. Start Claude Code with `claude`.
2. Paste this and press Enter:
   ```
   /plugin install quote-to-cash --marketplace setell-ai/skills
   ```
3. When it asks to add the marketplace, say yes. Then choose **Install for you (user scope)**.

### ChatGPT

Skills are on ChatGPT Business, Enterprise and Edu. ChatGPT Plus and Free don't have skills yet, so use the free Claude plan instead.

1. Download [quote-to-cash.zip](https://github.com/setell-ai/skills/releases/latest/download/quote-to-cash.zip).
2. In ChatGPT, click **Plugins** in the sidebar, then open the **Skills** tab.
3. Click **Add**, then **Upload from your computer**, and choose the zip.
4. Wait for the scan to finish.

### Cursor and OpenAI Codex (CLI and IDE extension)

Both apps load skills from the same folder, so one command sets up both.

1. Open Terminal (Mac) or PowerShell (Windows).
2. Paste this and press Enter.

   Mac and Linux:

   ```
   mkdir -p ~/.agents/skills && curl -L https://github.com/setell-ai/skills/archive/refs/heads/main.tar.gz | tar -xz -C ~/.agents/skills --strip-components=3 skills-main/quote-to-cash/skills/quote-to-cash
   ```

   Windows:

   ```
   mkdir -Force $HOME\.agents\skills; curl.exe -L -o $env:TEMP\setell-skills.tar.gz https://github.com/setell-ai/skills/archive/refs/heads/main.tar.gz; tar -xzf $env:TEMP\setell-skills.tar.gz -C $HOME\.agents\skills --strip-components=3 skills-main/quote-to-cash/skills/quote-to-cash
   ```

3. Restart Cursor or Codex.

### Any agent, with one command

If you have Node.js, this installs the skill for the agents on your computer (Claude Code, Codex, Cursor and many more). It asks which ones.

```
npx skills add setell-ai/skills
```

### Other agents that read `SKILL.md`

Copy the folder `quote-to-cash/skills/quote-to-cash/` into the folder your agent loads skills from.

### Check that it worked

Start a new chat and paste:

> Quote this: 50 aluminum brackets, 4 by 3 inches, cut from 1/4 inch 6061 plate, four holes, clear anodize, needed in 3 weeks.

If the skill is on, the answer asks you for three numbers: your hourly labor rate, your markup on materials, and your sales tax rate. If you get a finished quote with no questions, the skill didn't load. See the fixes below.

### If it doesn't work

- **Claude answers but doesn't ask for your rates.** Open **Settings > Capabilities** and turn on **Code execution and file creation** (newer layouts call it **Create and edit files**). Skills need it. Then start a new chat.
- **Claude says "This repository isn't a marketplace".** A different repo got picked in step 3. Do step 3 again and pick the one named **skills** from **Setell-AI**.
- **Claude has no Add marketplace option.** Upload the skill instead. Download [quote-to-cash.zip](https://github.com/setell-ai/skills/releases/latest/download/quote-to-cash.zip), open **Customize > Skills**, click **+**, then **Create skill**, then **Upload a skill**, and choose the zip. On a Team or Enterprise plan, your Claude admin may need to allow this.
- **Claude Code says it doesn't know `--marketplace`.** Your Claude Code is older. Run `/plugin marketplace add setell-ai/skills`, then `/plugin install quote-to-cash@setell`.
- **Cursor or Codex doesn't find the skill.** Check that the file `~/.agents/skills/quote-to-cash/SKILL.md` exists, then restart the app. In Cursor, the skill shows under **Customize**, then **Skills**. In Codex, type `/skills` to see the list.

### Connect Setell (optional, needs a Setell account)

The skill works without Setell. If you sign up and want Setell to price quotes from your past jobs and send them for you, connect it to the same app. That step works on any Setell plan, including Free. The steps for each app are in [`quote-to-cash/skills/quote-to-cash/references/connect.md`](quote-to-cash/skills/quote-to-cash/references/connect.md), or ask your agent "How do I connect Setell?" and it walks you through them.

## What's in the skill

```
quote-to-cash/skills/quote-to-cash/
  SKILL.md                    step 1, the quote, and the rules for every step
  references/follow-up.md     step 2, quotes that went quiet
  references/invoice.md       step 3, the invoice
  references/handoff.md       the one Setell line the skill shows per run
  references/connect.md       how to connect Setell, for each app
  templates/                  quote, invoice and follow-up layouts
  examples/                   a sample RFQ and the quote made from it
```

The skill sends nothing to Setell until you connect it. It runs in your agent with your data.

The plugin also declares the Setell connector (`https://go.setell.ai/api/mcp`). It does nothing until you sign in to Setell. Once you do, its tools write to your Setell account: they create jobs and quotes, send a quote after you say to, and create the invoice in QuickBooks or Xero.

## Setell

[Setell](https://setell.ai) does the same jobs every week from your own data: it prices quotes from your past jobs, sends them from your email, follows up on its own, and creates the invoice in QuickBooks or Xero. If you connect Setell to your agent, the skill hands its work to Setell in place of doing it by hand.

## License

MIT

<!--
Source of truth: packages/skills/ in the Setell monorepo. The public repo
setell-ai/skills and its quote-to-cash.zip Release are built from it on every
push to main by .github/workflows/public-mirrors.yml. Don't edit them by hand.
-->
