import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import Header from '@/components/Header';

export default function Essentials() {
    return (
        <>
            <Header />
            <div className="products-container">
                {products.map(product => (
                    <ProductCard key={product.id} {...product} />
                ))}
            </div>
        </>
    );
}
