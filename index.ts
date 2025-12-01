import axios from "axios";
import inquirer from "inquirer";
import chalk from "chalk";

let lastPrices: Record<string, number> = {};
let priceHistory: Record<string, number[]> = {};

// Binance symbol mapping
const symbolMap: Record<string, string> = {
  btc: "BTCUSDT",
  eth: "ETHUSDT",
  sol: "SOLUSDT",
  xrp: "XRPUSDT",
  ada: "ADAUSDT",
  doge: "DOGEUSDT",
  dot: "DOTUSDT",
  link: "LINKUSDT",
  ton: "TONUSDT",
};

async function fetchPrice(symbol: string): Promise<number | null> {
  try {
    const response = await axios.get(
      `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`
    );
    return parseFloat(response.data.price);
  } catch {
    return null;
  }
}

// Draw ASCII price graph
function drawChart(coin: string, prices: number[]) {
  if (prices.length < 2) return "";

  const min = Math.min(...prices);
  const max = Math.max(...prices);

  let output = `\n${coin.toUpperCase()} Price Chart (last ${prices.length} samples)\n`;

  for (let p of prices) {
    const barLength =
      max === min ? 5 : Math.round(((p - min) / (max - min)) * 10);

    const bar = "█".repeat(barLength);
    output += `${p.toFixed(2).padEnd(8)} | ${bar}\n`;
  }

  output += "---------------------------------------\n";
  return output;
}

function printTable(prices: Record<string, number | null>, coins: string[]) {
  console.clear();
  console.log(chalk.blue("📊 Real-Time Crypto Price Tracker (Binance API)"));
  console.log("Updating every 5 seconds...\n");

  console.log("----------------------------------------");
  console.log("COIN\t\tPRICE (USD)");
  console.log("----------------------------------------");

  for (const coin of coins) {
    const price = prices[coin];

    if (price === null) {
      console.log(`${coin.toUpperCase()}\t\t${chalk.red("Error")}`);
      continue;
    }

    let colored = chalk.white("$" + price);

    if (lastPrices[coin] !== undefined) {
      if (price > lastPrices[coin]) {
        colored = chalk.green("$" + price);
      } else if (price < lastPrices[coin]) {
        colored = chalk.red("$" + price);
      }
    }

    console.log(`${coin.toUpperCase()}\t\t${colored}`);
    lastPrices[coin] = price;

    // Update chart history
    priceHistory[coin].push(price);
    if (priceHistory[coin].length > 10) priceHistory[coin].shift();
  }

  console.log("----------------------------------------\n");

  // PRINT GRAPHS
  for (const coin of coins) {
    console.log(drawChart(coin, priceHistory[coin]));
  }
}

async function main() {
  const answers = await inquirer.prompt([
    {
      name: "coins",
      message: "Enter coins (comma-separated, e.g., btc, eth, sol):",
    },
  ]);

  const coins = answers.coins
    .split(",")
    .map((c: string) => c.trim().toLowerCase())
    .filter((c: string) => c in symbolMap);

  if (coins.length === 0) {
    console.log(chalk.red("No valid coins entered."));
    return;
  }

  // Initialize price history storage
  coins.forEach((c) => (priceHistory[c] = []));

  async function update() {
    const results: Record<string, number | null> = {};

    for (const c of coins) {
      results[c] = await fetchPrice(symbolMap[c]);
    }

    printTable(results, coins);
  }

  await update();
  setInterval(update, 5000);
}

main();
