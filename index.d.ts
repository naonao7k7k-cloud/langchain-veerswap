export interface VeerSwapToolOptions {
  catalogUrl?: string;
}

export interface VeerSwapTool {
  name: string;
  description: string;
  invoke(input: any): Promise<string>;
}

export const CATALOG_URL: string;
export function fetchVeerSwapCatalog(catalogUrl?: string): Promise<Record<string, unknown>>;
export function createVeerSwapTools(options?: VeerSwapToolOptions): VeerSwapTool[];
