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
    claude mcp add fodda "npx -y fodda-mcp" --env FODDA_API_KEY="your_api_key"
    ```

### 3. Claude Desktop
*   Edit your Claude Desktop config (located at `~/Library/Application Support/Claude/claude_desktop_config.json` on macOS) and append:
    ```json
    {
      "mcpServers": {
        "fodda": {
          "command": "npx",
          "args": ["-y", "fodda-mcp"],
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

1.  **`list_graphs`** - Discover available knowledge graphs and metadata.
2.  **`search_graph`** - Hybrid keyword + semantic search across curated graphs.
3.  **`get_neighbors`** - Traverse graph relationships from seed nodes.
4.  **`get_evidence`** - Retrieve source articles, citations, and provenance.
5.  **`brand_tracker`** - Compile a Brand Intelligence Profile across all graphs.
6.  **`deep_research_topic`** - Launch an autonomous research session combining graphs with live web search.
7.  **`consult_analyst`** - Engage a Synthetic Analyst persona for expert synthesis.

---

## 💳 Getting Started
Sign up at [app.fodda.ai](https://app.fodda.ai) for a free API key (100 queries/month on the Base tier). Pro and Enterprise plans available for teams.
