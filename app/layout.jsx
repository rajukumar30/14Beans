import './globals.css';
const site=process.env.NEXT_PUBLIC_SITE_URL;
export const metadata={
 title:'14beans — Rooftop café in Aizawl, Mizoram',
 description:'Explore 14beans in College Veng, Aizawl: rooftop city views, coffee, matcha, sandwiches and sweet treats. Browse the menu and plan your visit.',
 ...(site?{metadataBase:new URL(site),alternates:{canonical:'/'}}:{}),
 openGraph:{title:'14beans | Good things come with a view',description:'Coffee, comfort food and the city at your feet. Discover 14beans in Aizawl.',type:'website',...(site?{images:['/images/night.jpg']}: {})},
 robots:{index:false,follow:false}
};
export default function RootLayout({children}){return <html lang="en"><body>{children}</body></html>}
