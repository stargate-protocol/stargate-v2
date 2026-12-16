const { getAddress } = require('ethers/lib/utils');
const { extendEnvironment } = require('hardhat/config');

const { Stage, endpointIdToChainKey, endpointIdToStage } = require('@layerzerolabs/lz-definitions');

const endpointName = 'EndpointV2';

extendEnvironment(({ deployments, network }) => {
    const { eid, isLocalEid, alt } = network.config;
    if (eid == null || isLocalEid) return;

    const stage = endpointIdToStage(eid);
    if (stage !== Stage.MAINNET && stage !== Stage.TESTNET) return;

    const get = deployments.get.bind(deployments);
    const getOrNull = deployments.getOrNull.bind(deployments);

    async function getEndpointDeployment() {
        // Keep complete deployment artifacts when Hardhat already has one.
        const existing = await getOrNull(endpointName);
        if (existing != null) return existing;

        // Use native import here because the address package is ESM and Hardhat's config is CommonJS.
        const { findProtocolSnapshotAddress } = await import('@layerzerolabs/lz-contract-addresses');
        const address = findProtocolSnapshotAddress(endpointName, endpointIdToChainKey(eid), stage);
        if (address == null) return existing;

        const { abi } = await deployments.getArtifact(alt ? 'EndpointV2Alt' : endpointName);
        return { address: getAddress(address), abi };
    }

    deployments.getOrNull = (name) => (name === endpointName ? getEndpointDeployment() : getOrNull(name));
    deployments.get = async (name) => {
        if (name !== endpointName) return get(name);

        return (await getEndpointDeployment()) ?? get(name);
    };
});
