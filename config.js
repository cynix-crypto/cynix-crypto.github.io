window.CYNIX_WEB = { net: 'testnet', nets: { testnet: 'https://92.5.151.79/', mainnet: 'https://92.5.151.79/main/' }, launch: 1798804800, blocks: 'https://cynix-block.github.io/' };
if (Date.now() >= 1798804800000) { CYNIX_WEB.net = 'mainnet'; CYNIX_WEB.launch = 0; }
