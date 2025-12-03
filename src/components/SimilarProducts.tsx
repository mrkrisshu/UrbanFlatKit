import { products } from '@/data/products';
import ProductCard from './ProductCard';

interface SimilarProductsProps {
    productId: number;
}

export default function SimilarProducts({ productId }: SimilarProductsProps) {
    const product = products.find(p => p.id === productId);
    if (!product) return null;

    const category = product.category.split(' · ')[0];
    const similarProducts = products
        .filter(p => p.id !== productId && p.category.startsWith(category))
        .slice(0, 6);

    if (similarProducts.length === 0) return null;

    return (
        <div className="similar-products">
            <h2>Similar {category} Items</h2>
            <div className="products-container">
                {similarProducts.map(p => (
                    <ProductCard key={p.id} {...p} />
                ))}
            </div>
        </div>
    );
}
