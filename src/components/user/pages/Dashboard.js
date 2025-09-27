import { lazy, Suspense } from 'react';

const NavigationBar = lazy(() => import('../layout/Navigationbar'));
const Header = lazy(() => import('../layout/Header'));
const HeroBanner = lazy(() => import('./home/HeroSection'));
const CategorySection = lazy(() => import('./home/CategorySection'));
const PromoBanner = lazy(() => import('./home/PromoBanner'));
const Footer = lazy(() => import('../layout/Footer'));

const Loader = () => <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>;

const HomePage = () => {
    return (
        <div className="">
            <Suspense fallback={<Loader />}>
                <Header />
                <NavigationBar />
                <HeroBanner />
            </Suspense>

            <Suspense fallback={<Loader />}>

                <PromoBanner />
                <CategorySection />

                {/* <JewelryCategories />
                <WarrantyFeatures />
                <ServiceShowcase />
                <SonasutraCollections />
                <BannerSlidder /> */}
                {/* <ExclusiveDealsSection /> */}
                {/* <CaratLaneSignup /> */}
            </Suspense>

            {/* Footer and Support */}
            <Suspense fallback={<Loader />}>
               <Footer />
               {/*   <FloatingSupportMenu /> */}
            </Suspense>
        </div>
    );
};

export default HomePage;
