
import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";
import CustomDropdown from "../components/CustomDropdown";

function Home() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [brand, setBrand] = useState("All");
    const [sort, setSort] = useState("default");
    const [currentPage, setCurrentPage] = useState(1);

    // Fetch products using TanStack Query
    const {
        data: products = [],
        isLoading,
        isError,
        error
    } = useQuery({
        queryKey: ["products"],
        queryFn: getProducts
    });
    const activeProducts = products.filter(
    (product) => product.isArchived !== true
);

    const filteredProducts = activeProducts
        .filter((product) => {
            const matchesSearch = product.title
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesCategory =
                category === "All" || product.category === category;

            const matchesBrand =
                brand === "All" || product.brand === brand;

            return matchesSearch && matchesCategory && matchesBrand;
        })
        .sort((a, b) => {
            if (sort === "low-high") return a.price - b.price;
            if (sort === "high-low") return b.price - a.price;
            return 0;
        });

    const productsPerPage = 10;
    const lastIndex = currentPage * productsPerPage;
    const firstIndex = lastIndex - productsPerPage;

    const currentProducts = filteredProducts.slice(
        firstIndex,
        lastIndex
    );

    const totalPages = Math.ceil(
        filteredProducts.length / productsPerPage
    );

    useEffect(() => {
        setCurrentPage(1);
    }, [search, category, brand, sort]);

    if (isLoading) {
        return <h2 className="text-center mt-10">Loading products...</h2>;
    }

    if (isError) {
        return (
            <h2 className="text-center mt-10 text-red-600">
                {error.message}
            </h2>
        );
    }

    return (
        <div className="bg-[#F2F2F2] min-h-screen p-8">

            {/* HERO SECTION */}
            <section className="hero-section">
                <div className="hero-glow"></div>

                <div className="hero-content">
                    <p className="hero-tag">
                        ✦ THE NEXT SHOPPING EXPERIENCE
                    </p>

                    <h1>
                        Discover
                        <br />
                        Something
                        <br />
                        <span>Extraordinary.</span>
                    </h1>

                    <p className="hero-description">
                        Explore products designed to inspire.
                        Find your next favourite thing with MyStore.
                    </p>

                    <a href="#products" className="hero-button">
                        Explore Collection ↗
                    </a>
                </div>

                <div className="hero-visual">
                    <div className="hero-circle"></div>
                    <div className="hero-orbit"></div>

                    <div className="hero-floating-card">
                        <span>MY STORE</span>
                        <h2>NEW<br />ARRIVALS</h2>
                        <p>Explore the collection ↗</p>
                    </div>

                    <div className="hero-small-orb"></div>
                </div>

                <div className="hero-bottom">
                    <span>DESIGN YOUR EVERYDAY</span>
                    <span>SCROLL TO EXPLORE ↓</span>
                </div>
            </section>

            {/* PRODUCTS SECTION */}
            <div id="products" className="mt-16 scroll-mt-28">

                <div className="products-heading">
                    <div>
                        <p className="products-label">✦ CURATED FOR YOU</p>

                        <h1>
                            Explore Our
                            <span> Collection.</span>
                        </h1>
                    </div>

                    <p className="products-subtitle">
                        Find something extraordinary for your everyday life.
                    </p>
                </div>

                <div className="product-filters one-line-filters">

                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="category-dropdown search-filter"
                    />


                    <CustomDropdown
                        value={category}
                        onChange={setCategory}
                        className="category-filter"
                        options={[
                            { value: "All", label: "All Categories" },
                            { value: "Mobiles", label: "Mobiles" },
                            { value: "Laptops", label: "Laptops" },
                            { value: "Accessories", label: "Accessories" }
                        ]}
                    />


                    <CustomDropdown
                        value={brand}
                        onChange={setBrand}
                        className="brand-filter"
                        options={[
                            { value: "All", label: "All Brands" },
                            {
                                value: "Apple",
                                label: "Apple",
                                logo: "https://cdn.simpleicons.org/apple/000000"
                            },
                            {
                                value: "Samsung",
                                label: "Samsung",
                                logo: "https://cdn.simpleicons.org/samsung/1428A0"
                            },
                            {
                                value: "HP",
                                label: "HP",
                                logo: "https://cdn.simpleicons.org/hp/0096D6"
                            },
                            {
                                value: "Dell",
                                label: "Dell",
                                logo: "https://cdn.simpleicons.org/dell/007DB8"
                            },
                            {
                                value: "ASUS",
                                label: "ASUS",
                                logo: "https://cdn.simpleicons.org/asus/000000"
                            },
                            {
                                value: "Lenovo",
                                label: "Lenovo",
                                logo: "https://cdn.simpleicons.org/lenovo/E2231A"
                            },
                            {
                                value: "Sony",
                                label: "Sony",
                                logo: "https://cdn.simpleicons.org/sony/000000"
                            },
                            {
                                value: "JBL",
                                label: "JBL",
                                logo: "https://cdn.simpleicons.org/jbl/FF3300"
                            },
                            {
                                value: "OnePlus",
                                label: "OnePlus",
                                logo: "https://cdn.simpleicons.org/oneplus/F5010C"
                            },
                            {
                                value: "Google",
                                label: "Google",
                                logo: "https://cdn.simpleicons.org/google/4285F4"
                            },
                            {
                                value: "Xiaomi",
                                label: "Xiaomi",
                                logo: "https://cdn.simpleicons.org/xiaomi/FF6900"
                            }
                        ]}
                    />


                    <CustomDropdown
                        value={sort}
                        onChange={setSort}
                        className="sort-filter"
                        options={[
                            { value: "default", label: "Default Sorting" },
                            { value: "low-high", label: "Price: Low to High" },
                            { value: "high-low", label: "Price: High to Low" }
                        ]}
                    />


                </div>

                {/* PRODUCT GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {currentProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <p className="text-center mt-10">
                        No products found.
                    </p>
                )}

                {/* PAGINATION */}
                {totalPages > 1 && (
                    <div className="pagination">

                        <button
                            onClick={() => setCurrentPage((prev) => prev - 1)}
                            disabled={currentPage === 1}
                            className="pagination-nav"
                        >
                            ← Previous
                        </button>

                        {Array.from({ length: totalPages }, (_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentPage(index + 1)}
                                className={
                                    currentPage === index + 1
                                        ? "active"
                                        : ""
                                }
                            >
                                {index + 1}
                            </button>
                        ))}

                        <button
                            onClick={() => setCurrentPage((prev) => prev + 1)}
                            disabled={currentPage === totalPages}
                            className="pagination-nav"
                        >
                            Next →
                        </button>

                    </div>
                )}
            </div>
        </div>
    );
}

export default Home;
