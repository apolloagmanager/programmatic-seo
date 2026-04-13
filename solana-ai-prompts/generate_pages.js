const fs = require('fs');
const path = require('path');

const topic = 'AI Prompt Engineering for Solana Developers';
const rootDir = path.join(__dirname, 'pages');

// Create output directory if not exists
if (!fs.existsSync(rootDir)) {
  fs.mkdirSync(rootDir, { recursive: true });
}

// 50 AI prompt topics for Solana development with descriptive titles
const promptTopics = [
  'Smart Contract Testing', 'Anchor Debugging', 'PDA Structures', 
  'Token Minting & Distribution', 'Fee Optimization', 'Wallet Integration',
  'CPI Invocations', 'Account Structures', 'Rust SIMD', 'Client Development',
  'Token Swaps', 'Security Auditing', 'Simulator Testing', 'Validator Monitoring',
  'DeFi Strategies', 'NFT Projects', 'Solana Beach API', 'Minting Bots',
  'Transaction Parsing', 'Candy Machine', 'Oracle Integration', 'SPL Governance',
  'Token Vesting', 'Hyperdrive Integration', 'Compressed NFTs', 
  'State Compression', 'Parallel Execution', 'Accounts DB', 'Geyser Plugin',
  'Local Validator', 'WebSocket Monitoring', 'Breakpoint Security', 'AB Testing',
  'Transactions Filtering', 'MEV Protection', 'AI Price Prediction',
  'Liquidity Pools', 'Staking Automation', 'On-Chain DNS', 'Bonfida Domain',
  'Shadow Drive Storage', 'Bandwidth Optimization', 'Zero-Copy Deserialization',
  'PDAs Security Audit', 'Fee Markets Insights', 'On-Chain Analytics',
  'C/S Architecture', 'Berkelie Trees', 'Turbine Protocol'
];

const promptTypes = [
  'testing', 'debugging', 'structure design', 'distribution strategies', 
  'cost reduction', 'integration patterns', 'invocation methods',
  'storage optimization', 'performance tuning', 'client development',
  'swap automation', 'vulnerability scanning', 'simulation workflows',
  'monitoring setup', 'yield optimization', 'metadata workflows',
  'data aggregation', 'transaction management', 'event parsing',
  'mint management', 'data validation', 'governance participation',
  'vesting schedules', 'gas optimization', 'NFT compression', 
  'state management', 'parallel computing', 'storage design',
  'plugin development', 'validation setup', 'realtime monitoring',
  'exploit prevention', 'experimentation', 'transaction filtering',
  'frontrunning protection', 'AI prediction', 'liquidity provisioning',
  'staking automation', 'naming services', 'domain services',
  'distributed storage', 'network optimization', 'memory management',
  'security review', 'fee analysis', 'data analytics', 
  'architecture design', 'cryptographic proofs', 'networking protocols'
];

// Generate 50 prompt objects
const prompts = Array.from({length: 50}, (_, i) => ({
  id: i + 1,
  title: `${promptTopics[i]}`,
  description: `Optimized AI prompts for ${promptTypes[i]} on the Solana blockchain`
}));

// Generate individual HTML files
prompts.forEach(prompt => {
  const content = `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${prompt.title} | ${topic}</title>
    <meta name="description" content="${prompt.description}">
    
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "${prompt.title}",
      "description": "${prompt.description}"
    }
    </script>
  </head>
  
  <body>
    <header>
      <h1>${prompt.title}</h1>
    </header>
    
    <main>
      <article>
        <p>${prompt.description}</p>
        
        <h2>Top Prompt Templates</h2>
        <ul>
          <li>Supercharge your Solana development workflow</li>
          <li>Get instant suggestions for complex Solana programming tasks</li>
          <li>Optimize your application's performance on Solana</li>
        </ul>
        
        <div class="signup">
          <p>Get daily prompt updates delivered via Telegram:</p>
          <p><a href="https://t.me/ApolloAIPromptsBot">Join Apollo AI Prompts Channel</a></p>
        </div>
      </article>
    </main>
    
    <footer>
      <p>${topic} &copy; ${new Date().getFullYear()}</p>
    </footer>
  </body>
  </html>`;

  fs.writeFileSync(
    path.join(rootDir, `solana-prompt-${prompt.id}.html`),
    content.trim()
  );
});

console.log(`Generated ${prompts.length} pages in ${rootDir}`);