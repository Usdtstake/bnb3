const $ = (id) => document.getElementById(id);
const amount = $("amount");
const range = $("amountRange");
const fmt = (n) => "$" + Number(n).toLocaleString("en-US", {minimumFractionDigits:2, maximumFractionDigits:2});

function updateCalculator(value) {
  const n = Math.max(10, Math.min(10000000, Number(value) || 10));
  const reward = n * 0.008 * 250;
  amount.value = n;
  range.value = Math.min(10000, n);
  $("rewards").textContent = fmt(reward);
  $("principal").textContent = fmt(n);
  $("rewardLine").textContent = fmt(reward);
  $("total").textContent = fmt(n + reward);
  $("commissionBase").textContent = fmt(n);
  $("devAmount").textContent = fmt(n * .02);
  $("l1").textContent = fmt(n * .05);
  $("l2").textContent = fmt(n * .03);
  $("l3").textContent = fmt(n * .02);
  $("l4").textContent = fmt(n * .01);
  $("l5").textContent = fmt(n * .01);
}
amount.addEventListener("input", () => updateCalculator(amount.value));
range.addEventListener("input", () => updateCalculator(range.value));
updateCalculator(100);

async function connectWallet() {
  const message = $("walletMessage");
  if (!window.ethereum) {
    message.textContent = "No injected wallet detected. Open this site in MetaMask's browser or install MetaMask.";
    return;
  }
  try {
    const accounts = await window.ethereum.request({method: "eth_requestAccounts"});
    const chain = await window.ethereum.request({method: "eth_chainId"});
    const account = accounts[0];
    $("walletShort").textContent = account.slice(0,6) + "..." + account.slice(-4);
    const isBscTestnet = chain === "0x61";
    $("networkStatus").textContent = isBscTestnet ? "BSC Testnet ✓" : "Wrong network";
    message.textContent = "Connected: " + account + (isBscTestnet ? " — BSC Testnet selected." : " — Switch to BSC Testnet (Chain ID 97) to continue testing.");
  } catch (e) {
    message.textContent = e && e.message ? e.message : "Wallet connection was cancelled.";
  }
}
$("connectBtn").addEventListener("click", connectWallet);
$("connectBtn2").addEventListener("click", connectWallet);
if (window.ethereum) {
  window.ethereum.on?.("accountsChanged", () => location.reload());
  window.ethereum.on?.("chainChanged", () => location.reload());
}
