# langchain-veerswap

LangChain tools for offline multi-chain cryptocurrency address & destination-tag/memo validation and querying [VeerSwap](https://veerswap.com/)'s public read-only OpenAPI 3.1 asset catalog (`GET /api/v1/catalog`).

## Installation

```bash
npm install langchain-veerswap @langchain/core
```

## Usage

```js
const { createVeerSwapTools } = require("langchain-veerswap");

const [validateAddressTool, getCatalogTool] = createVeerSwapTools();
const res = await validateAddressTool.invoke({
  network: "XRP",
  address: "rEb8TK3gBgk5auZkwc6sHnwrGVJH8DuaLh",
});
console.log(res);
```

## Links

- Website: https://veerswap.com/
- OpenAPI 3.1 Catalog: https://veerswap.com/openapi.json
- License: MIT
