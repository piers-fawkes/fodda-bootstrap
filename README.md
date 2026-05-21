# Fodda Agent Bootstrap Template

A quickstart template repository to connect your AI agent (Cursor, Claude Code, Windsurf, or Claude Desktop) to Fodda's Expert Knowledge Graphs. 

Fodda provides access to **100+ expert-curated knowledge graphs** covering retail, beauty, fashion, sports, consumer electronics, and CPG. Instead of relying on generic LLM training data or raw web search, your agents can query Fodda via Model Context Protocol (MCP) to retrieve cited evidence chains, macro overviews, and structured market trend analysis.

---

## 🚀 Quick Setup (30 Seconds)

1.  **Clone this repository:**
    ```bash
    git clone https://github.com/piers-fawkes/fodda-bootstrap.git
    cd fodda-bootstrap
    ```
2.  **Run the interactive setup:**
    ```bash
    npm run setup
    ```
    This script prompts you for your Fodda API key and email (available at [app.fodda.ai](https://app.fodda.ai)) and writes your Cursor configuration automatically.

---

## 🛠️ Supported IDEs & Clients

### 1. Cursor
*   Open this workspace folder in Cursor.
*   Cursor will automatically read `.cursor/mcp.json` and load the Fodda MCP server.
*   Verify it works by asking Cursor: `Show me available Fodda tools.`

### 2. Claude Code
*   After running `npm run setup`, copy and paste the generated command:
    ```bash
    claude mcp add fodda-retail "npx fodda-mcp" --env FODDA_API_KEY="your_api_key"
    ```

### 3. Claude Desktop
*   Edit your Claude Desktop config (located at `~/Library/Application Support/Claude/claude_desktop_config.json` on macOS) and append:
    ```json
    {
      "mcpServers": {
        "fodda-retail": {
          "command": "npx",
          "args": ["fodda-mcp"],
          "env": {
            "FODDA_API_KEY": "YOUR_API_KEY_HERE"
          }
        }
      }
    }
    ```

---

## 🔍 Try These Example Queries

Fodda excels at returning structured, cited facts rather than general LLM hallucinations. Ask your agent to run the following queries:

### Retail & Commerce Trends
*   `"What are the latest consumer electronics trends in circular design according to Fodda?"`
*   `"Give me a macro overview of retail trends in resale."`
*   `"Analyze the CBRE retail data on Dutch shopping streets resilience."`

### Beauty & CPG
*   `"What are the GLP-1 impact signals on beauty product categories?"`
*   `"Find evidence chains for emerging luxury branding strategies."`

---

## ⚡ Available Tools

Once connected, your agent can call these native MCP tools:

1.  **`search_graph`** - Search Fodda's knowledge graphs.
2.  **`get_neighbors`** - Retrieve neighboring nodes in a graph.
3.  **`get_evidence`** - Find citations and raw evidence chains for an insight.
4.  **`psfk_overview`** - Generate macro overviews of a specific trend vertical.
5.  **`psfk_insights`** - Query AI-synthesized trend analyses.

---

## 💳 Autonomous Billing (Pay-Per-Query)
Fodda natively supports autonomous agent billing. Developers can leverage:
*   **Stripe SPTs:** Self-serve subscription/consumption tokens.
*   **Lava.so AI Wallets:** Fund your agent's query wallet at [app.fodda.ai](https://app.fodda.ai) for usage-based micro-billing.
