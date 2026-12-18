/** Cost in USD for a token count at a price quoted per 1M tokens. */
export function tokenCost(tokens: number, pricePerMillion: number): number {
  return (tokens / 1_000_000) * pricePerMillion;
}
