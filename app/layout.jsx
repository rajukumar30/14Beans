import './globals.css';
const site = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata = {
  title: '14Beans | Aizawl, from above',
  description: 'A rooftop café in College Veng, Aizawl. Coffee, comfort food, leafy terraces and the city lights of Mizoram.',
  ...(site ? {metadataBase: new URL(site), alternates: {canonical: '/'}} : {}),
  openGraph: {title: '14Beans | Aizawl, from above', description: 'Coffee, slow moments and a hillside that turns into a thousand lights.', type: 'website', ...(site ? {images: ['/images/night.jpg']} : {})},
  robots: {index: false, follow: false},
};
export default function RootLayout({children}) {
  return <html lang="en"><body>{children}</body></html>;
}
