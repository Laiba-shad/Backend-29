import React, { useState } from "react";
import ProductList from "./ProductList";
import AddProduct from "./AddProduct";
export interface ProductType {
  name: string;
  price: number;
  category: number;
  quantity: number;
  rating: number;
}

const ProductDashboard = () => {
    const [products, setProducts] = useState<ProductType[]>([])
    const handleAddProduct = (newproduct: ProductType) => {
        setProducts([...products, newproduct])
    }
  return (
    <div>
      <h1>Products</h1>
      <ProductList products={products}/>
      <AddProduct onAddProduct={handleAddProduct}/>
    </div>
  );
};

export default ProductDashboard;
