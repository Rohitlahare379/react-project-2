import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/ProductGrid';
import SkeletonCard from '../components/SkeletonCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

function Home() {
    const { products, loading } = useProducts();

    const featuredProducts = products.slice(0, 4);

    const heroSlides = [
        {
            title: 'Discover Your Next Favorite Find',
            subtitle: 'Shop the latest trends in electronics, fashion, and home essentials with LuxeStore\'s premium collection.',
            bg: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(16, 185, 129, 0.1) 100%)',
            link: '/products'
        },
        {
            title: 'Exclusive Spring Collection',
            subtitle: 'Refresh your wardrobe with our newest arrivals crafted for comfort and style.',
            bg: 'linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%)',
            link: '/products?sort=newest'
        },
        {
            title: 'Next-Gen Electronics',
            subtitle: 'Upgrade your tech with cutting-edge devices designed for the future.',
            bg: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%)',
            link: '/products?category=electronics'
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <Swiper
                modules={[Autoplay, Pagination, Navigation]}
                navigation={true}
                spaceBetween={0}
                slidesPerView={1}
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                style={{ marginBottom: '4rem', borderRadius: '24px', overflow: 'hidden' }}
            >
                {heroSlides.map((slide, idx) => (
                    <SwiperSlide key={idx}>
                        <section className="hero-section" style={{ background: slide.bg, margin: 0, borderRadius: 0 }}>
                            <div className="hero-content">
                                <motion.h1
                                    className="hero-title"
                                    initial={{ y: 30, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    {slide.title}
                                </motion.h1>
                                <motion.p
                                    className="hero-subtitle"
                                    initial={{ y: 30, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    {slide.subtitle}
                                </motion.p>
                                <motion.div
                                    initial={{ y: 30, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                >
                                    <Link to={slide.link || "/products"} className="btn-primary">
                                        Shop Now <FiArrowRight />
                                    </Link>
                                </motion.div>
                            </div>
                        </section>
                    </SwiperSlide>
                ))}
            </Swiper>

            <section className="feature-section">
                <div className="section-title">
                    <h2>Featured Products</h2>
                    <Link to="/products" style={{ fontSize: '1rem', color: 'var(--primary)', fontWeight: 600 }}>
                        View All
                    </Link>
                </div>

                {loading ? (
                    <div className="product-grid">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <SkeletonCard key={i} />
                        ))}
                    </div>
                ) : (
                    <ProductGrid products={featuredProducts} />
                )}
            </section>
        </motion.div>
    );
}

export default Home;
