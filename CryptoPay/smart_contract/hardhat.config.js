require('@nomiclabs/hardhat-waffle');

module.exports = {
  solidity: '0.8.0',
  networks: {
    goerli: {
      url: 'https://eth-goerli.g.alchemy.com/v2/REDACTED_ALCHEMY_KEY',
      accounts: ['REDACTED_WALLET_PRIVATE_KEY'],
    },
  },
};