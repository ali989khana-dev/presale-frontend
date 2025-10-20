import { formatUnits } from "viem";

const TOKEN_DECIMALS = 18;

export function formatToken(bi: bigint) {
  // 1) convert from wei to token units
  const asStr = formatUnits(bi, TOKEN_DECIMALS); // "2500"
  // 2) pretty-print with thousands separators
  const n = Number(asStr);
  const pretty = Number.isFinite(n)
    ? new Intl.NumberFormat(undefined, { maximumFractionDigits: 6 }).format(n)
    : asStr;
  return `${pretty}`; // "2,500"
}

export function formatTokenNoStyles(bi: bigint) {
  const asStr = formatUnits(bi, TOKEN_DECIMALS);
  return asStr;
}
