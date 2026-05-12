const { ethers } = require("ethers");

async function sendFunding(amount) {
  const provider = new ethers.JsonRpcProvider("https://polygon-rpc.com");

  const wallet = new ethers.Wallet(
    process.env.PRIVATE_KEY || "PRIVATE_KEY",
    provider
  );

  const tx = await wallet.sendTransaction({
    to: "GOV_WALLET_ADDRESS",
    value: ethers.parseEther(amount.toString())
  });

  return tx;
}

module.exports = sendFunding;