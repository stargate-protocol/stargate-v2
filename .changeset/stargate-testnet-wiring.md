---
"@stargatefinance/stg-definitions-v2": major
"@stargatefinance/stg-evm-v2": major
---

- Deprecate Kaia Kairos, Mantle Sepolia, and Monad testnet.
- Pin LayerZero Labs as the sole required DVN for TokenMessaging and CreditMessaging on the retained testnet chains.
- Set the configured testnet planner on pools and Hydra contracts.
- Use the deployer for testnet Circle and TIP-20 token roles when OneSig is absent.
- Raise the taxi receive gas limit for transfers into Ethereum Sepolia from 150,000 to 250,000.
