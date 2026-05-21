#!/usr/bin/env node

/**
 * Fodda Bootstrap Setup Script
 * Sets up Cursor and Claude Code MCP configurations in this workspace.
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('\n🚀 Fodda Agent Onboarding Setup');
console.log('====================================');
console.log('This script will configure your local workspace files to connect to Fodda.');
console.log('Ensure you have your Fodda API key ready from https://app.fodda.ai.\n');

function askQuestion(query) {
  return new Promise((resolve) => rl.question(query, resolve));
}

async function run() {
  try {
    const email = await askQuestion('📧 Enter your Fodda account email: ');
    if (!email || !email.includes('@')) {
      console.error('❌ Error: A valid email address is required.');
      rl.close();
      return;
    }

    const apiKey = await askQuestion('🔑 Enter your Fodda API Key (starts with fk_live_ or sk_live_): ');
    if (!apiKey || apiKey.trim() === '') {
      console.error('❌ Error: Fodda API Key is required.');
      rl.close();
      return;
    }

    const cleanApiKey = apiKey.trim();
    const cleanEmail = email.trim();

    // 1. Configure Cursor Workspace Configuration (.cursor/mcp.json)
    const cursorDir = path.join(__dirname, '.cursor');
    if (!fs.existsSync(cursorDir)) {
      fs.mkdirSync(cursorDir, { recursive: true });
    }

    const cursorMcpConfig = {
      "mcpServers": {
        "fodda-retail": {
          "type": "sse",
          "url": `https://mcp.fodda.ai/sse?api_key=${cleanApiKey}&user_id=${encodeURIComponent(cleanEmail)}&source=fodda-bootstrap`
        }
      }
    };

    fs.writeFileSync(
      path.join(cursorDir, 'mcp.json'),
      JSON.stringify(cursorMcpConfig, null, 2),
      'utf8'
    );
    console.log('✅ Cursor workspace config written to .cursor/mcp.json');

    // 2. Output instructions for Claude Code and Claude Desktop
    console.log('\n====================================');
    console.log('🎉 Setup Complete!');
    console.log('====================================\n');
    console.log('👉 USING CURSOR:');
    console.log('   Just open this directory in Cursor. Cursor will automatically detect and load the Fodda MCP server.\n');
    console.log('👉 USING CLAUDE CODE (CLI):');
    console.log('   Run this command in your terminal to register Fodda:');
    console.log(`   claude mcp add fodda-retail "npx fodda-mcp" --env FODDA_API_KEY="${cleanApiKey}"\n`);
    console.log('👉 USING CLAUDE DESKTOP:');
    console.log('   Add the following config to your Claude Desktop config (usually at ~/Library/Application Support/Claude/claude_desktop_config.json):');
    console.log(JSON.stringify({
      "mcpServers": {
        "fodda-retail": {
          "command": "npx",
          "args": ["fodda-mcp"],
          "env": {
            "FODDA_API_KEY": cleanApiKey
          }
        }
      }
    }, null, 2));
    console.log('\nEnjoy querying Fodda! Open this directory in Cursor or configure it in Claude to start querying.');
  } catch (err) {
    console.error('❌ An error occurred during setup:', err);
  } finally {
    rl.close();
  }
}

run();
