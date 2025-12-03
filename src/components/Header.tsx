import Link from 'next/link';

export default function Header() {
    return (
        <div className="header">
            <div className="header-left">
                <Link href="/essentials">
                    <h1 className="urban-brand">
                        Urban<br />FlatKit
                    </h1>
                </Link>
            </div>
            <div className="header-right">
                <div className="filter-tag essential">essential</div>
                <div className="filter-tag important">important</div>
                <div className="filter-tag optional">optional</div>
            </div>
        </div>
    );
}
