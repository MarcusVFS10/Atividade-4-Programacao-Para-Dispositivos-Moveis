import { Product } from "../models/Product";

export class ProductService {

  validateName(name: string, products: Product[]): string | null {

    if (name.trim().length <= 2) {
      return "O nome do produto deve ter mais de 2 caracteres";
    }

    const exists = products.find(
      product => product.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
      return "Já existe um produto com esse nome";
    }

    return null;
  }

}