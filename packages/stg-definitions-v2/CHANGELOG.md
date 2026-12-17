# @stargatefinance/stg-definitions-v2

## 12.0.0

### Major Changes

- e435c01: Use Canary Sponsored in place of Canary for mainnet CreditMessaging and TokenMessaging, including existing per-path DVN overrides.

  Remove the `DVNS.CANARY` address list. Consumers looking up Canary Sponsored addresses should use `DVNS.CANARY_SPONSORED`.

### Patch Changes

- 348621c: Raise Sei TAXI lzReceive gas to 250k
- 85137c3: Add Telcoin mainnet configuration for Hydra USDC.e and WETH.

## 11.0.0

### Major Changes

- c720e22: Deprecate Bus mode for all pathways
- 7a0e7a6: Shutdown Metis, Gravity, GOAT and Camp mainnet
- 9f4f5c0: Shutdown Aurora, Gnosis, Lightlink and Taiko
- 25d53f6: Shutdown Horizen mainnet

## 10.0.0

### Major Changes

- 55971a1: Shutdown Edu mainnet
  Shutdown Degen mainnet
- 6222862: Shutdown superposition

### Patch Changes

- f857213: Configured MemeCore Mainnet

## 9.0.0

### Major Changes

- d580ca9: Shutdown Shimmer mainnet

### Patch Changes

- da784a3: Configured OPN Mainnet

## 8.0.0

### Major Changes

- 660de73: Shutdown Rarible, Moonbeam and Moonriver
- 7690d0f: Shutdown Glue mainnet
- 8d7de0d: Shutdown Swell mainnet
- 31f3040: Shutdown Botanix

### Patch Changes

- 24197da: Allow defining the max message size per path
- 938c95d: Bump Polygon TokenMessaging bus gas limit

## 7.0.7

### Patch Changes

- e4fa3e0: Deploy Mintable Burnable Credit Messaging in Ethereum

## 7.0.6

### Patch Changes

- 967e5c0: Rayls WETH deployment

## 7.0.5

### Patch Changes

- fadb7d3: Rayls Deployment

## 7.0.4

### Patch Changes

- cc19c4c: Disabling bus for ault

## 7.0.3

### Patch Changes

- 45c5cab: Add canary DVN to the paths toward a 3/3 DVN configuration, with existing per-path overrides preserved

## 7.0.2

### Patch Changes

- ed0be06: deployed SubtensorEVM Mainnet and Ault Mainnet

## 7.0.1

### Patch Changes

- d48ebfb: Configured and deployed Gensyn Mainnet
- 0a225b2: Updated Berachain confiugration to have LZ_Labs as required and Bera, Nethermind, USDT0,Canary as 2/4 optionals

## 7.0.0

### Major Changes

- 5ab3414: Shutdown sophon mainnet

### Patch Changes

- b22f8d8: Moca Mainnet Config and Deployments

## 6.1.2

### Patch Changes

- ba99d64: InjectiveEVM mainnet deployment
- 238f281: Added InjectiveEVM network mainnet config

## 6.1.1

### Patch Changes

- 00dafd8: Redeployed Tempo mainnet

## 6.1.0

### Minor Changes

- d5447ca: Add support for Alt chains and TIP20 OFTs
- aad46a8: Added support for unwiring single asset
  Unwired EURC in avalanche and base mainnet

### Patch Changes

- ac41ca8: Deployed Tempo mainnet
- 961ff5a: config: horizen mainnet
- 2531c88: Configured Tempo mainnet
- df38b5c: Horizen deployment for USDC.e
- eba6d0b: Configured and deployed tempo moderato testnet

## 6.0.2

### Patch Changes

- 39b37ae: Configured and deployed wETH on Redbelly

## 6.0.1

### Patch Changes

- eb73e8a: Adding Redbelly deployment

## 6.0.0

### Major Changes

- a3e8214: Done DVN migration 1st step: set LZ_Labs DVN and Stargate DVN as optional

### Patch Changes

- e5c5a98: Added Redbelly mainnet configuration
- 173cb95: Done DVN migration 2nd step: set LZ_Labs DVN as required, remove optional DVNs

## 5.0.4

### Patch Changes

- d23bf8a: Added GateLayer deployment
- d7740ea: Added GateLayer mainnet configuration

## 5.0.3

### Patch Changes

- 560d705: Added Stable mainnet configuration
- 9801c6e: Deployed to Stable mainnet

## 5.0.2

### Patch Changes

- f02ef24: Added doma mainnet config
- 07d1916: Upgraded packages versions

## 5.0.1

### Patch Changes

- 8183d3e: Added Camp network mainnet config
- e4f0996: Update packages

## 5.0.0

### Major Changes

- 0047bbc: Removed all references to deprecated chains (XChain, CronosZKEVM, Codex, Ebi, Plume, ZKSync)

### Patch Changes

- 50a0da2: Added EURC mesh
- 67e21d9: Setting plasma native drop to 0
- d5b0b2e: Added Plasma mainnet config
- 175ec1e: Increase somnia credit messaging gas limit by 1 million
- 4470c74: Plasma mainnet deployment
- e72e193: Added Apex Fusion Nexus mainnet config
- dba67b5: Added og mainnet config

## 4.0.0

### Major Changes

- 4795c5a: Shutdown cronoszkevm mainnet
- 665b3cd: Shutdown Codex mainnet
- 536a6c3: Shutdown odyssey testnet
- 47331cf: Shutdown XChain mainnet

### Minor Changes

- 18592b7: - Added `EURC` token support by introducing new contracts, deployment scripts, and configuration files following the existing `USDC` pattern.
  - Refactored `USDC`-specific devtools to use a generic CircleFiatToken naming, enabling reuse across both `USDC` and `EURC`.

### Patch Changes

- 10c0272: Edu mainnet config
- 1a092d9: Addded Somnia mainnet config
- 31b73c1: Bump somnia gas limit
- 138547e: bump versions
- b0fa7ab: Fixed Hedera mainnet native drop amount considering on the native token decimals
- cb4330f: Orderly mainnet configuration

## 3.0.0

### Major Changes

- 4a8eece: Shutdown Plume legacy

### Patch Changes

- a3078b8: Hedera chain config
- 8988aba: Hedera mainnet deployment

## 2.0.5

### Patch Changes

- ba6a4b6: Sophon mainnet config
- 131aee8: Sophon mainnet deployment
  Bump packages versions

## 2.0.4

### Patch Changes

- 391728d: bump credits
- 18179f7: Botanix mainnet configuration
- 332d944: swell mainnet configuration
- 5605211: unichain bump
- fb17003: bump versions
- f3ae1c2: bump taxi plumephoenix

## 2.0.3

### Patch Changes

- 2ed591e: bump versions
- c702833: Nibiru mainnet config
- fb569b8: xdc mainnet config
- 8888925: manta pacific mainnet config
- 17b46a3: zkatana shutdown
- f4ae7dc: Glue Gas

## 2.0.2

### Patch Changes

- 3018c0e: plume phoenix mainnet config
  bump lz-definitions version
- c8ddf14: deploy cronos zkevm mainnet
- d61bc7c: Avalance fuji testnet config
- bc8f9c6: shutdown bl3 testnet
- 4598297: cronos zkevm mainnet config
- a58c9cf: bump gas
- 7bf5388: bump packages

## 2.0.1

### Patch Changes

- 831e204: bump versions

## 2.0.0

### Major Changes

- ca93271: Ebi shutdown

### Patch Changes

- 381ce82: cronos evm deployment
- 15aeef1: Cronos evm mainnet config
- 8ac1688: safe url fix for ape
- da11e80: monad testnet config

## 1.4.10

### Patch Changes

- cb4848b: ape mainnet
- 7ac6710: Updating packages
- 2874f1b: telos mainnet
- b08c16e: bump gas
- 7a4064e: bump gas limits
- 87c92a6: updated unichain tx service url to production url

## 1.4.9

### Patch Changes

- 25129c6: story aminnet
- 4487e04: bera safe api
- 110bd5e: unichain mainnet
- 6715fc6: updating packages
- 5c1b68c: story oft wrapper

## 1.4.8

### Patch Changes

- 0791b03: goat mainnet config
- f42047c: bump gaslimit
- 56d4490: Updating packages
- c674e0a: gnosis safe
- f1ae9bf: update nativeDrop

## 1.4.7

### Patch Changes

- 62d3ff9: gnosis mainnet config
- 9fa29e5: update packages

## 1.4.6

### Patch Changes

- 28a9fe8: new dependencies for bera
- 92851db: flowevm mainnet config
- 9bcdd2a: update packages

## 1.4.5

### Patch Changes

- 12e197e: Soneium Mainnet Config
- 3e4ebf0: Glue Mainnet Config
- d370440: berachain mainnet config
- 2b01ada: msig address

## 1.4.4

### Patch Changes

- 48dc419: updating packages

## 1.4.3

### Patch Changes

- 57f3aa1: plume usdt
- fb26852: peaq usdt update
- 7baaa4c: abstract eth definitions
- 165f566: abstract mainnet config

## 1.4.2

### Patch Changes

- 847a6f2: peaq custom gas
- 3a4ebbb: abstract

## 1.4.1

### Patch Changes

- 650b96f: ink mainnet
- 15e136b: Rootstock config
- 408bd54: hemi contracts
- 00d3d6e: fuse mainnet config
- ae6c67e: Updating packages
- 680e77b: safe addresses ink
- 9923622: islander usdt
- 9b41f9b: hemi

## 1.4.0

### Minor Changes

- 246556f: Renamed storyodyssey-testnet to odyssey-testnet

### Patch Changes

- e6193bd: executor bump

## 1.3.6

### Patch Changes

- 427f30e: Codex Mainnet Config
- 7be2990: vana usdt
- 63af792: codex
- 2f0bda9: islander usdt

## 1.3.5

### Patch Changes

- 90500af: Plume updates
- 19f993b: superposition usdc
- b2a2ac5: plume mainnet
- cbbf60a: vana mainnet config
- b263a9c: Mantle Sepolia Testnet
- aede3f7: final plume stargateoftusdc, feelib, token
- bc66d16: Superposition
- 19f993b: Superposition update
- 52766b7: Superposition deployment
- 3d2232d: Plume Updates

## 1.3.4

### Patch Changes

- d5f5fae: plume mainnet
- ba5517b: plume mainnet config changeset

## 1.3.3

### Patch Changes

- 974c8e6: Story Odyssey Testnet

## 1.3.2

### Patch Changes

- 253a1a8: bl3 testnet
- da1a8b9: degen mainnet

## 1.3.1

### Patch Changes

- 9dc7d09: peaq usdt
- 48b1dc6: degen mainnet config
- ea8c128: Updating peaq USDT configurations

## 1.3.0

### Minor Changes

- 676b2cd: Support for external USDT deployments

## 1.2.5

### Patch Changes

- c8104b4: Peaq Deployments
- 453dec7: peaq mainnet config

## 1.2.4

### Patch Changes

- f0de1b6: Updating packages

## 1.2.3

### Patch Changes

- 64e325b: lightlink mainnet config
- 8a64b34: Update dependencies
- 4e66bc7: Updating packages

## 1.2.2

### Patch Changes

- 8865894: publish coredao hydra

## 1.2.1

### Patch Changes

- 005f00c: Specify confirmation for Credit & Token messaging
- 7ceef3c: Add coredao mainnet config

## 1.2.0

### Minor Changes

- 9712025: Update Gravity nativeDropAmount to 2

## 1.1.9

### Patch Changes

- ed568bc: Update native drop gas limit to 20k
- 54f5da9: adjust metis bus ride limit

## 1.1.8

### Patch Changes

- 742431c: Add USDC & USDT pools (Sei & BNB)

## 1.1.7

### Patch Changes

- 19574c0: Update gas limits

## 1.1.6

### Patch Changes

- a0c734f: update gas limits with optimism
- 338d0dc: Update gas limits for bus: Base, Metis, Optimism

## 1.1.5

### Patch Changes

- 677404e: Add USDC & USDT pools (Sei & BNB)

## 1.1.4

### Patch Changes

- bbb57e3: Clean up order of constants

## 1.1.3

### Patch Changes

- 628ad50: Typoe in multisig configs

## 1.1.2

### Patch Changes

- 7c036ea: Update oft wrapper networks

## 1.1.1

### Patch Changes

- 8707395: Add support for flare
- b5bcc4c: Add Flare mainnet config

## 1.1.0

### Minor Changes

- c5c942c: Make Token & Credit Messaging configs optional in network configs

## 1.0.7

### Patch Changes

- 800dd33: Added support for Gravity

## 1.0.6

### Patch Changes

- 3e85be5: Updated to latest lz labs dependencies
- b8e04cb: Add existing networks to OFTWrapper config

## 1.0.5

### Patch Changes

- 01dc45c: Add OFTWrapper configuration constants & deploy script

## 1.0.4

### Patch Changes

- 771cca1: Update the taiko dvn

## 1.0.3

### Patch Changes

- 7ca5b2b: Fix Safe addresses for XChain

## 1.0.2

### Patch Changes

- 75816d2: Add SEI
- 75816d2: Add XCHAIN
- 75816d2: Add IOTA
- 75816d2: Add TAIKO

## 1.0.1

### Patch Changes

- 05a4cf8: Update @LayerZero-Labs dependencies

## 1.0.0

### Major Changes

- 2e28e41: Version 1.0.0. This version contains no breaking changes and has no implications for downstream projects.

## 0.3.24

### Patch Changes

- a771201: Updated @LayerZero-Labs dependencies

## 0.3.23

### Patch Changes

- f5a0eb6: Fix Rarible Safe URL
- f5a0eb6: Add Safe config for EBI and Rarible

## 0.3.22

### Patch Changes

- 78669cc: Update Base Gas Limits

## 0.3.21

### Patch Changes

- 8cf1d53: Angus accidently added stg as a reward token for opt and arb

## 0.3.20

### Patch Changes

- a79d331: Add rarible configuration

## 0.3.19

### Patch Changes

- 3992187: Move safe config into stg-definitions-v2

## 0.3.18

### Patch Changes

- f8b21e6: Mainnet V3

## 0.3.17

### Patch Changes

- 0063f29: Use USDC as a default name

## 0.3.16

### Patch Changes

- 3cc27f6: Only use USDC.e for USDC on scroll

## 0.3.15

### Patch Changes

- 08bd65f: Mainnet version 2 deployed and wired

## 0.3.14

### Patch Changes

- 61b8de6: Wire and enable metis and meth on ethereum

## 0.3.13

### Patch Changes

- ccd997b: Add getNetworkConfig utility; Make queueCapacity required on NetworkConfig

## 0.3.12

### Patch Changes

- ed17316: Fixes for deployment names

## 0.3.11

### Patch Changes

- e607567: STG address on zkSync

## 0.3.10

### Patch Changes

- aaf3a30: Add deployments for zk-sync

## 0.3.9

### Patch Changes

- 349ec78: Update to latest LZ package 2.3.10 and deploy/enable EBI
- 63323b4: Re-enable zkSync mainnet configuration

## 0.3.8

### Patch Changes

- 1f78d28: Add required DVNs to token & credit messaging configs
- 1f78d28: Drop naitveDrop default amount

## 0.3.7

### Patch Changes

- 41e1b9f: Mainnet v1 deployment

## 0.3.6

### Patch Changes

- 6d7ee45: Configure credit-messaging to use 40k gasLimit and 40k for MSG_TYPE=0

## 0.3.5

### Patch Changes

- b250ca4: Add ebi and comment out ethereum mainnet for now

## 0.3.4

### Patch Changes

- 9f00fac: Update lz-definitions dependencies

## 0.3.3

### Patch Changes

- 91feb8f: Update lz-definitions dependencies

## 0.3.2

### Patch Changes

- b0bdbc9: Add TokenMessaging config to stg-definitions-v2

## 0.3.1

### Patch Changes

- b2dbf3c: Updated to testnet v3

## 0.3.0

### Minor Changes

- 8197d58: Removed QueueCapacityConfig in favor of puting queueCapacity in NetworkConfig

## 0.2.5

### Patch Changes

- 8585652: Remove ETH asset from BSC sandbox

## 0.2.4

### Patch Changes

- 31004ee: Update @LayerZero-Labs dependencies

## 0.2.3

### Patch Changes

- 5d160b8: Drop unused constants

## 0.2.2

### Patch Changes

- af3c3a8: Adding setNativeDropAmount to token-messaging sdk

## 0.2.1

### Patch Changes

- e3eea38: Update @LayerZero-Labs dependencies

## 0.2.0

### Minor Changes

- 93ba7e2: Drop keys.json & rpcs.json

## 0.1.10

### Patch Changes

- 5c4fa08: Refactor gasLimit config in Token Messaging sdk

## 0.1.9

### Patch Changes

- acbfa59: Updating Kava USDT address

## 0.1.8

### Patch Changes

- afe0d5e: Updating Metis USDT symbol and updating Mantle USDC address

## 0.1.7

### Patch Changes

- 28f78e6: Mainnet USDC Token Config

## 0.1.6

### Patch Changes

- 0ac1507: Mainnet ETH Token Config
- 43304da: Mainnet USDT Token Config

## 0.1.5

### Patch Changes

- ab3b752: Adding 'METIS' and 'mETH' to token config

## 0.1.4

### Patch Changes

- 1e7f93a: Drop BelowZero

## 0.1.3

### Patch Changes

- f3fe359: Update constants for reward tokens

## 0.1.2

### Patch Changes

- 0bd2564: Update monorepo dependencies

## 0.1.1

### Patch Changes

- 24e9e02: Add missing constants to stg definitions for USDC, USDT, and Eth

## 0.1.0

### Minor Changes

- 6b523eb: Removing the BUSD and LUSD configurations and scripts

## 0.0.13

### Patch Changes

- 5cb4984: Add configurations to deploy and wire USDT on optimism-sepolia testnet

## 0.0.12

### Patch Changes

- 5ae58ce: Updated USDT ASSETS config to include testnet eid and address
- faaa7af: Add reward token configurations for sandbox

## 0.0.11

### Patch Changes

- f4e50f4: Rename `TokenNetworksConfig` and `TokenNetworkConfig`; Add `getAssetType`

## 0.0.10

### Patch Changes

- e8698db: Add AssetId type to stg-definitions-v2

## 0.0.9

### Patch Changes

- 8e7253d: Renamed TOKENS to ASSETS

## 0.0.8

### Patch Changes

- 5a67332: Making networks required in TokenConfig. Adding type to TokenNetworkConfig.

## 0.0.7

### Patch Changes

- c8e9dee: Add isTokenName assertion function

## 0.0.6

### Patch Changes

- 408e629: Update @LayerZero-Labs dependencies to 2.1.27

## 0.0.5

### Patch Changes

- 98a2d44: Add individual deploy scripts for tokens & assets
- 4a04c71: Move address configuration under TOKENS

## 0.0.4

### Patch Changes

- 100a226: Update nativeCap to match nativeDropAmount \* numPassengers

## 0.0.3

### Patch Changes

- a522327: Remove BSC from LUSD and ETH pools

## 0.0.2

### Patch Changes

- 0d1d70d: unique chain id and add new chain to localnet
