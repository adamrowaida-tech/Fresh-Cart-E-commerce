import {
  BrandType,
  CategoryType,
  ProductType,
  SubcategoryType,
} from "./types/product.type";
const BASE_URL = "https://ecommerce.routemisr.com/api/v1";

type ListResponse<T> = {
  data: T[];
  metadata?: { numberOfPages?: number };
};

async function request<T>(
  path: string,
  revalidate = 3600,
): Promise<T | undefined> {
  try {
    const res = await fetch(`${BASE_URL}${path}`, { next: { revalidate } });
    if (!res.ok) return undefined;
    return (await res.json()) as T;
  } catch {
    return undefined;
  }
}

async function getAllPages<T>(path: string): Promise<T[] | undefined> {
  const first = await request<ListResponse<T>>(`${path}?page=1`);
  if (!first) return undefined;

  const totalPages = first.metadata?.numberOfPages ?? 1;
  if (totalPages <= 1) return first.data;

  const rest = await Promise.all(
    Array.from({ length: totalPages - 1 }, (_, i) =>
      request<ListResponse<T>>(`${path}?page=${i + 2}`),
    ),
  );

  return [...first.data, ...rest.flatMap((r) => r?.data ?? [])];
}

/* ---------- Products ---------- */
export async function getAllProducts(): Promise<ProductType[] | undefined> {
  const res = await request<ListResponse<ProductType>>("/products");
  return res?.data;
}

export async function getEveryProduct(): Promise<ProductType[] | undefined> {
  return getAllPages<ProductType>("/products");
}

export async function getSingleProduct(
  id: string,
): Promise<ProductType | undefined> {
  const res = await request<{ data: ProductType }>(`/products/${id}`, 60);
  return res?.data;
}

/* ---------- Categories ---------- */

export async function getAllCategories(): Promise<CategoryType[] | undefined> {
  return getAllPages<CategoryType>("/categories");
}

/* ---------- Brands ---------- */

export async function getAllBrands(): Promise<BrandType[] | undefined> {
  return getAllPages<BrandType>("/brands");
}
/* ---------- Subcategories ---------- */

export async function getSubcategories(
  categoryId: string,
): Promise<SubcategoryType[] | undefined> {
  const res = await request<ListResponse<SubcategoryType>>(
    `/categories/${categoryId}/subcategories`,
  );
  return res?.data;
}
