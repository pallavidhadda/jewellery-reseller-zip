import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    metadataBase: new URL('http://localhost:3000'),
    title: 'JewelHaat - Start Your Luxury Jewelry Business Today',
    description: 'Create your own branded jewelry store in minutes. Curate products, set your prices, and earn commissions. No inventory, no hassle.',
    keywords: 'JewelHaat, jewelry, reseller, ecommerce, dropshipping, online store, jewelry business, luxury jewelry',
    authors: [{ name: 'JewelHaat' }],
    icons: {
        icon: '/images/logo.png',
        apple: '/images/logo.png',
    },
    openGraph: {
        title: 'JewelHaat - Luxury Jewelry Reseller Platform',
        description: 'Launch your jewelry business with JewelHaat - zero inventory, heritage quality.',
        type: 'website',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className="antialiased">
                {children}
            </body>
        </html>
    );
}
