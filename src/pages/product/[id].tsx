import { useRouter } from 'next/router';
import Link from 'next/link';
import { products, getRelatedProducts } from '@/data/products';
import Head from 'next/head';

export default function ProductPage() {
    const router = useRouter();
    const { id } = router.query;

    const product = products.find(p => p.id === Number(id));

    if (!product) {
        return <div className="error-page">Product not found</div>;
    }

    const relatedProducts = getRelatedProducts(product.id);

    return (
        <>
            <Head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
            </Head>

            <div className="detail-page-v2">
                {/* Header Matching Essentials Page */}
                <div className="top-header">
                    <div className="header-left">
                        <Link href="/essentials">
                            <h1 className="brand-name">Urban<br />FlatKit</h1>
                        </Link>
                    </div>
                    <div className="header-right">
                        <div className="filter-tag essential">essential</div>
                        <div className="filter-tag important">important</div>
                        <div className="filter-tag optional">optional</div>
                    </div>
                </div>

                {/* Main Content - No Scroll */}
                <div className="page-content">
                    {/* Left: Image + Back Button */}
                    <div className="left-section">
                        <Link href="/essentials" className="back-btn-float">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M19 12H5M12 19l-7-7 7-7" />
                            </svg>
                        </Link>
                        {product.bookmark && <div className={`pin-main ${product.bookmark}`}></div>}
                        <div className="product-image">
                            {product.image ? (
                                <img src={product.image} alt={product.title} />
                            ) : (
                                <div className="img-placeholder">📦</div>
                            )}
                        </div>
                        <div className="product-details">
                            <div className="category-label">{product.category}</div>
                            <h2 className="product-name">{product.title}</h2>
                        </div>
                    </div>

                    {/* Right: Related Items */}
                    {relatedProducts.length > 0 && (
                        <div className="right-section">
                            <h3 className="section-title">OTHER ITEMS</h3>
                            <div className="related-items">
                                {relatedProducts.map(p => (
                                    <Link key={p.id} href={`/product/${p.id}`} className="rel-item">
                                        {p.bookmark && <div className={`pin-rel ${p.bookmark}`}></div>}
                                        <div className="rel-img">
                                            {p.image ? <img src={p.image} alt={p.title} /> : <div className="rel-placeholder">📦</div>}
                                        </div>
                                        <div className="rel-name">{p.title}</div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <style jsx global>{`
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
                    background: #fafafa;
                    overflow: hidden;
                }

                .detail-page-v2 {
                    height: 100vh;
                    display: flex;
                    flex-direction: column;
                    overflow: hidden;
                }

                /* Header Matching Essentials */
                .top-header {
                    background: white;
                    padding: 17px;
                    border-bottom: 1px solid #f0f0f0;
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                }

                .header-left h1 {
                    font-size: 1.5rem;
                    font-weight: 400;
                    color: #1d1d1f;
                    line-height: 1.2;
                    cursor: pointer;
                }

                .header-left a {
                    text-decoration: none;
                    color: inherit;
                }

                .header-left a:hover h1 {
                    opacity: 0.7;
                }

                .brand-name {
                    position: relative;
                    display: inline-block;
                }

                .brand-name::after {
                    content: '';
                    position: absolute;
                    bottom: -3px;
                    left: 0;
                    right: 0;
                    height: 2px;
                    background: #10b981;
                }

                .header-right {
                    display: flex;
                    gap: 28px;
                    align-items: center;
                }

                .filter-tag {
                    font-size: 0.875rem;
                    color: #1d1d1f;
                    cursor: default;
                    position: relative;
                    padding-top: 22px;
                    font-weight: 400;
                }

                .filter-tag::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 18px;
                    height: 26px;
                    clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 75%, 0 100%);
                }

                .filter-tag.essential::before {
                    background: #007AFF;
                }

                .filter-tag.important::before {
                    background: #AF52DE;
                }

                .filter-tag.optional::before {
                    background: #FF9500;
                }

                /* Content */
                .page-content {
                    flex: 1;
                    display: flex;
                    gap: 24px;
                    padding: 24px;
                    overflow: hidden;
                }

                /* Left Section */
                .left-section {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    position: relative;
                    gap: 16px;
                }

                .back-btn-float {
                    position: absolute;
                    top: 12px;
                    left: 12px;
                    width: 38px;
                    height: 38px;
                    background: white;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                    color: #333;
                    transition: all 0.2s;
                    z-index: 20;
                }

                .back-btn-float:hover {
                    background: #10b981;
                    color: white;
                    transform: scale(1.1);
                }

                .pin-main {
                    position: absolute;
                    top: 12px;
                    right: 12px;
                    width: 50px;
                    height: 66px;
                    clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 85%, 0 100%);
                    z-index: 15;
                    filter: drop-shadow(0 3px 12px rgba(0,0,0,0.25));
                }

                .product-image {
                    width: 100%;
                    max-width: 520px;
                    aspect-ratio: 1;
                    background: white;
                    border-radius: 20px;
                    overflow: hidden;
                    box-shadow: 0 6px 24px rgba(0,0,0,0.12);
                }

                .product-image img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .img-placeholder {
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 80px;
                    color: #ddd;
                }

                .product-details {
                    text-align: center;
                }

                .category-label {
                    font-size: 12px;
                    text-transform: uppercase;
                    letter-spacing: 1.8px;
                    color: #10b981;
                    font-weight: 700;
                    margin-bottom: 8px;
                }

                .product-name {
                    font-size: 28px;
                    font-weight: 600;
                    color: #1a1a1a;
                }

                /* Right Section - Bigger */
                .right-section {
                    width: 380px;
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                }

                .section-title {
                    font-size: 15px;
                    font-weight: 700;
                    color: #1a1a1a;
                    letter-spacing: 1.3px;
                    text-transform: uppercase;
                }

                .related-items {
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                    overflow-y: auto;
                    padding-right: 8px;
                }

                .related-items::-webkit-scrollbar {
                    width: 4px;
                }

                .related-items::-webkit-scrollbar-thumb {
                    background: #10b981;
                    border-radius: 4px;
                }

                .rel-item {
                    position: relative;
                    display: flex;
                    gap: 20px;
                    align-items: center;
                    background: white;
                    border-radius: 16px;
                    padding: 18px;
                    text-decoration: none;
                    transition: all 0.3s;
                    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
                }

                .rel-item:hover {
                    transform: translateX(6px);
                    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
                }

                .pin-rel {
                    position: absolute;
                    top: 12px;
                    right: 12px;
                    width: 32px;
                    height: 44px;
                    clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 85%, 0 100%);
                    z-index: 5;
                    filter: drop-shadow(0 2px 8px rgba(0,0,0,0.2));
                }

                .rel-img {
                    width: 140px;
                    height: 140px;
                    background: #f5f5f5;
                    border-radius: 12px;
                    overflow: hidden;
                    flex-shrink: 0;
                }

                .rel-img img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .rel-placeholder {
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 44px;
                    color: #ddd;
                }

                .rel-name {
                    flex: 1;
                    font-size: 16px;
                    font-weight: 600;
                    color: #1a1a1a;
                    line-height: 1.4;
                }

                /* Bookmark Colors */
                .blue {
                    background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
                }

                .purple {
                    background: linear-gradient(135deg, #a855f7 0%, #9333ea 100%);
                }

                .orange {
                    background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
                }

                /* Mobile Responsive */
                @media (max-width: 768px) {
                    body {
                        overflow-y: auto;
                    }

                    .detail-page-v2 {
                        height: auto;
                        min-height: 100vh;
                    }

                    .page-content {
                        flex-direction: column;
                        padding: 16px;
                        gap: 20px;
                    }

                    .left-section {
                        gap: 12px;
                    }

                    .product-image {
                        max-width: 100%;
                    }

                    .product-name {
                        font-size: 22px;
                    }

                    .right-section {
                        width: 100%;
                    }

                    .related-items {
                        flex-direction: row;
                        overflow-x: auto;
                        overflow-y: visible;
                        padding-bottom: 8px;
                    }

                    .related-items::-webkit-scrollbar {
                        height: 4px;
                    }

                    .rel-item {
                        flex-direction: column;
                        min-width: 180px;
                        text-align: center;
                    }

                    .rel-img {
                        width: 150px;
                        height: 150px;
                    }

                    .back-btn-float {
                        width: 34px;
                        height: 34px;
                        top: 8px;
                        left: 8px;
                    }

                    .pin-main {
                        width: 40px;
                        height: 54px;
                        top: 8px;
                        right: 8px;
                    }

                    .pin-rel {
                        width: 24px;
                        height: 34px;
                    }
                }
            `}</style>
        </>
    );
}
