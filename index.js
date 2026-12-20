const validator = require("veerswap-address-validator");

const CATALOG_URL = "https://veerswap.com/api/v1/catalog";

async function fetchVeerSwapCatalog(catalogUrl = CATALOG_URL) {
  const resp = await fetch(catalogUrl, { headers: { Accept: "application/json" } });
  if (!resp.ok) {
    throw new Error(`VeerSwap catalog request failed: HTTP ${resp.status}`);
  }
  return resp.json();
}

function createVeerSwapTools(options = {}) {
  const catalogUrl = options.catalogUrl || CATALOG_URL;
  const validateFn = validator.validateAddress || validator.default?.validateAddress;
  const memoFn = validator.requiresMemo || validator.default?.requiresMemo;

  const validateCryptoAddressTool = {
    name: "veerswap_validate_crypto_address",
    description: "Validate a cryptocurrency address format offline and check whether the network requires a destination tag or memo (XRP, XLM, TON, ATOM, EOS, HBAR).",
    invoke: async ({ address, network }) => {
      const valid = typeof validateFn === "function" ? Boolean(validateFn(address, network)) : false;
      const requiresMemo = typeof memoFn === "function" ? Boolean(memoFn(network)) : false;
      return JSON.stringify({ network: String(network).toUpperCase(), address, valid, requiresMemo });
    },
  };

  const getVeerSwapCatalogTool = {
    name: "veerswap_get_catalog",
    description: "Fetch VeerSwap's public read-only multi-chain asset catalog (70+ blockchains, 300+ assets, zero auth).",
    invoke: async () => {
      const data = await fetchVeerSwapCatalog(catalogUrl);
      return JSON.stringify(data);
    },
  };

  return [validateCryptoAddressTool, getVeerSwapCatalogTool];
}

module.exports = { createVeerSwapTools, fetchVeerSwapCatalog, CATALOG_URL };
