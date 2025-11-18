/**
 * Network configuration that reads from environment variable
 * Matches backend NETWORK_MODE behavior
 */

// Get network mode from environment (defaults to testnet)
const NETWORK_MODE = process.env.NEXT_PUBLIC_NETWORK_MODE || 'testnet';
const isMainnet = NETWORK_MODE === 'mainnet';

console.log(`🌐 Frontend running in ${NETWORK_MODE.toUpperCase()} mode`);

export const NETWORK_CONFIG = {
  NETWORK_MODE,
  IS_MAINNET: isMainnet,
  
  // Chain IDs based on network mode (match backend constants.js)
  CHAIN_IDS: {
    ETHEREUM: isMainnet ? 1 : 11155111, // Mainnet or Sepolia
    BSC: isMainnet ? 56 : 97, // Mainnet or BSC Testnet
    POLYGON: isMainnet ? 137 : 80002 // Mainnet or Amoy
  },
  
  // Chain names for contract lookup
  CHAIN_NAMES: {
    ETHEREUM: isMainnet ? 'ethereum' : 'sepolia',
    BSC: isMainnet ? 'bsc' : 'bsctest',
    POLYGON: isMainnet ? 'polygon' : 'amoy'
  }
};

export default NETWORK_CONFIG;

