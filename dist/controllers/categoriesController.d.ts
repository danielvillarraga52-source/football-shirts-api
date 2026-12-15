import { Category } from "../entities/Category";
import CategoryDto from "../interfaces/CategoryDto";
export declare const allCategoriesController: () => Promise<Category[]>;
export declare const createCategoryController: (categoryData: CategoryDto) => Promise<Category>;
export declare const editCategorieController: (id: number, categoryData: CategoryDto) => Promise<Category>;
export declare const deleteCategorieController: (id: number) => Promise<import("typeorm").DeleteResult>;
//# sourceMappingURL=categoriesController.d.ts.map