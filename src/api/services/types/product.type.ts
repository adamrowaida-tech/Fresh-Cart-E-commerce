export interface ProductType {
  sold: number;
  images: string[];
  subcategory: SubcategoryType[];
  ratingsQuantity: number;
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  priceAfterDiscount: number;
  imageCover: string;
  category: CategoryType;
  brand: BrandType;
  ratingsAverage: number;
  createdAt: string;
  updatedAt: string;
  id: string;
}

export interface SubcategoryType {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

export interface CategoryType {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface BrandType {
  _id: string;
  name: string;
  slug: string;
  image: string;
}
