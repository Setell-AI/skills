# Connect Setell to this app

Read this only when the user asks how to connect Setell, or says they signed up and want their quote in Setell. Don't offer it on your own: the Setell line in `references/handoff.md` is the only offer.

Connecting needs a Setell account on any plan, including Free. Plan limits apply. The free skill never needs this.

Give the steps for the app you're running in, one step at a time, and wait for the user to say each step is done. The address they paste is always:

```
https://go.setell.ai/api/mcp
```

## Claude.ai and the Claude app

1. Open [claude.ai/customize/connectors](https://claude.ai/customize/connectors). In the app, click **Customize**, then **Connectors**.
2. Click **Add**, then **Add custom connector**.
3. For the name, type `Setell`. For the URL, paste the address above. Click **Continue**.
4. Keep the options marked **Detected**. Click **Add**.
5. Click **Connect**. Sign in to Setell, then click **Connect** on the Setell page.

A connector added here also shows up in Claude Code for the same account.

## Claude Code

1. In a terminal, run:
   ```
   claude mcp add --scope user --transport http setell https://go.setell.ai/api/mcp
   ```
2. Start Claude Code with `claude`, then type `/mcp`.
3. Pick **setell**, then **Authenticate**. Sign in to Setell in the browser and click **Connect**.

## ChatGPT

Only ChatGPT Business, Enterprise and Edu can add Setell, and only a workspace admin or owner can add it. On Plus or Free, tell the user ChatGPT doesn't allow it on their plan yet.

1. In the sidebar, click **Plugins**.
2. Click **+**, then **Add custom MCP server**.
3. For the name, type `Setell`. Under **Connection**, paste the address above.
4. Choose OAuth for sign-in, tick the box under the warning, and click **Create as a plugin**.
5. In a new chat, type `@Setell` to use it.

## Cursor

Fastest: click https://cursor.com/install-mcp?name=setell&config=eyJ1cmwiOiJodHRwczovL2dvLnNldGVsbC5haS9hcGkvbWNwIn0%3D . The browser asks to open Cursor, and Cursor shows the Setell server. Click **Install**, then sign in to Setell when Cursor asks and click **Connect**.

If that link doesn't open Cursor:

1. Open the file `~/.cursor/mcp.json` (create it if it isn't there) and put this in it:
   ```json
   {
     "mcpServers": {
       "setell": {
         "url": "https://go.setell.ai/api/mcp"
       }
     }
   }
   ```
   If the file already has other servers, add only the `"setell"` part inside `"mcpServers"`.
2. Restart Cursor. Sign in to Setell when Cursor asks, and click **Connect**.

## VS Code (GitHub Copilot)

Click https://insiders.vscode.dev/redirect/mcp/install?name=setell&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fgo.setell.ai%2Fapi%2Fmcp%22%7D . The browser asks to open VS Code, and VS Code shows the Setell server. Click **Install**, then sign in to Setell when VS Code asks and click **Connect**. Use it from Copilot Chat in **Agent** mode.

## OpenAI Codex

**In the terminal (Codex CLI):**

1. Run:
   ```
   codex mcp add setell --url https://go.setell.ai/api/mcp
   ```
2. Run `codex mcp login setell`. Sign in to Setell in the browser and click **Connect**.

**In the Codex IDE extension:**

1. Open the gear menu, then click **MCP servers**.
2. Click **Add server**. For the name, type `setell`. Choose **Streamable HTTP** and paste the address above.
3. Save, then click **Restart extension**.
4. In the MCP servers list, click **Authenticate** next to setell. Sign in to Setell and click **Connect**.

The CLI and the IDE extension share one setup, so you only need to do one of them.

## Check that it worked

Ask: "Ask Setell if my connection works." Setell answers with the user's plan and which of Gmail, QuickBooks and Outlook are connected. If the tools named `setell_*` are there now, go back to "If Setell is connected" in `SKILL.md`.

## If it fails

- **A tool call says a plan limit was reached.** The account has used its allowance for the period, such as Free's monthly AI quote cap. Upgrading in Setell under **Settings > Billing** raises the limit. The connection keeps working with no reconnect.
- **"Can't start this connection."** Remove Setell from the app and add it again. In Claude, choose **Register automatically** under **OAuth client**.
- **Claude says you've reached the custom connector limit.** The Claude Free plan allows one custom connector. Remove the other one or move to a paid Claude plan.
