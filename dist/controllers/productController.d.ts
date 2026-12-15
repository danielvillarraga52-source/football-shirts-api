import { Product } from "../entities/Product";
import ProductDto from "../interfaces/productsDto/ProductDto";
import UpdateProductDto from "../interfaces/productsDto/UpdateProductsDto";
export declare const createProductController: (productData: ProductDto) => Promise<Product>;
export declare const allProductsController: () => Promise<Product[]>;
export declare const oneProductController: (id: number) => Promise<Product>;
export declare const editProductController: (id: number, productData: UpdateProductDto) => Promise<Product>;
export declare const productDeleteController: (id: number) => Promise<import("typeorm").DeleteResult>;
//# sourceMappingURL=productController.d.ts.map