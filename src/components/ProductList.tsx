import React, { useState } from 'react'
import type { ProductType } from './ProductDashboard'
interface ProductListProps {
    onAddProduct : (product: ProductType) => void
}

const ProductList = ({onAddProduct}:ProductListProps) => {
    const [product, setProduct] =useState<ProductType[]>([])
    const fetchProduct = () => {
        
    }
  return (
    <div>ProductList</div>
  )
}

export default ProductList