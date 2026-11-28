# BNBStake — BSC Testnet UI Demo

A mobile-friendly front-end prototype for Android browsers. It includes:
- MetaMask public-wallet connection and BSC Testnet chain check
- Local 0.8% × 250-day simple-return calculator
- Proposed 2% developer + five-level referral commission illustration
- Clear demo-only labels

## Important safety and scope

This is a **UI-only educational prototype**. It does not deploy or call a staking contract, accept USDT, transfer funds, pay referral rewards, or guarantee returns. The displayed figures are arithmetic simulations only.

The proposed 0.8% daily return is not evidence of a sustainable yield source. The stated referral structure and locked principal create substantial financial and legal risks. Do not accept public deposits or advertise guaranteed returns. Before any real-money product, obtain qualified legal advice, independently verify a sustainable revenue source, commission an independent smart-contract audit, and clearly disclose all risks and withdrawal conditions.

## Open locally on Android

1. Extract the ZIP using your phone's Files app.
2. Open `index.html` in a browser. Some Android file viewers restrict wallet injection on local files; for wallet connection, host the site on HTTPS and open it in MetaMask's in-app browser.
3. No build step is required.

## Publish free using GitHub Pages (Android)

1. Sign in at https://github.com/ and create a **public** repository, e.g. `bnbstake-demo`.
2. In the repository, choose **Add file → Upload files**.
3. Upload `index.html`, `styles.css`, and `app.js` from the extracted folder. Upload `README.md` too if desired.
4. Commit the files to the `main` branch.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch `main`, folder `/ (root)`, then Save.
8. Wait for GitHub Pages to publish. Your website URL will look like `https://YOUR-USERNAME.github.io/bnbstake-demo/`.

Alternative: use https://app.netlify.com/ and its manual deploy/upload option to publish the extracted website folder.

## BSC Testnet wallet settings

- Network: BNB Smart Chain Testnet
- Chain ID: 97
- Currency: tBNB
- RPC: https://bsc-testnet-dataseed.bnbchain.org
- Explorer: https://testnet.bscscan.com/

Only use testnet funds for development. Never share a wallet seed phrase or private key.
