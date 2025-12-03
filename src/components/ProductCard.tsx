import Link from 'next/link';

interface ProductCardProps {
    id: number;
    category: string;
    title: string;
    image: string;
    bookmark: string;
}

export default function ProductCard({ id, category, title, image, bookmark }: ProductCardProps) {
    return (
        <Link href={`/product/${id}`} className="product-card">
            {bookmark && <div className={`bookmark ${bookmark}`}></div>}
            <div className="product-image-wrapper">
                {image ? (
                    <img
                        className="product-image"
                        src={image}
                        alt={title}
                        onError={(e) => {
                            e.currentTarget.parentElement!.innerHTML = '<div class="placeholder">📦</div>';
                        }}
                    />
                ) : (
                    <div className="placeholder">📦</div>
                )}
            </div>
            <div className="product-info">
                <div className="product-category">{category}</div>
                <div className="product-title">{title}</div>
            </div>
        </Link>
    );
}
