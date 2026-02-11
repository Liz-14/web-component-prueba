/**
 * Modelo base para herencia en otros modelos.
 */
export abstract class ProductServiceInterface {
  abstract getProductById(id: string): Promise<string>;
}

