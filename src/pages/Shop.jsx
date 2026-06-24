import React, { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import { Row, Col, Slider, Select, Pagination, Input, Spin, Collapse, Rate, Button } from 'antd';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';

const { Panel } = Collapse;
const { Option } = Select;

const Shop = () => {
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedRating, setSelectedRating] = useState(0);
  const [priceRange, setPriceRange] = useState([0, 300]);
  const [sortBy, setSortBy] = useState('default');

  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8; // 8 products per page

  // Fetch search query and category from URL query parameters (e.g. on click from Home or Navbar)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchParam = params.get('search');
    const categoryParam = params.get('category');

    if (searchParam) {
      setSearchQuery(searchParam);
    } else {
      setSearchQuery('');
    }

    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else {
      setSelectedCategory('All');
    }
    
    // Reset other filters
    setSelectedBrand('All');
    setSelectedRating(0);
    setPriceRange([0, 300]);
    setSortBy('default');
    setCurrentPage(1);
  }, [location.search]);

  // Load all products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await api.get('/products');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Extract unique categories and brands for filter options
  const categories = useMemo(() => {
    const list = new Set(products.map(p => p.category));
    return ['All', ...Array.from(list)];
  }, [products]);

  const brands = useMemo(() => {
    const list = new Set(products.map(p => p.brand));
    return ['All', ...Array.from(list)];
  }, [products]);

  // Filtered & Sorted Products computed using useMemo
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        p => p.title.toLowerCase().includes(query) || 
             p.description.toLowerCase().includes(query) ||
             p.brand.toLowerCase().includes(query)
      );
    }

    // 2. Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // 3. Brand filter
    if (selectedBrand !== 'All') {
      result = result.filter(p => p.brand === selectedBrand);
    }

    // 4. Rating filter
    if (selectedRating > 0) {
      result = result.filter(p => p.rating >= selectedRating);
    }

    // 5. Price filter
    result = result.filter(p => {
      const activePrice = p.discountPrice || p.price;
      return activePrice >= priceRange[0] && activePrice <= priceRange[1];
    });

    // 6. Sorting
    if (sortBy === 'priceAsc') {
      result.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
    } else if (sortBy === 'priceDesc') {
      result.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, searchQuery, selectedCategory, selectedBrand, selectedRating, priceRange, sortBy]);

  // Paginated products
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredProducts.slice(startIndex, startIndex + pageSize);
  }, [filteredProducts, currentPage, pageSize]);

  // Reset all filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedBrand('All');
    setSelectedRating(0);
    setPriceRange([0, 300]);
    setSortBy('default');
    setCurrentPage(1);
  };

  return (
    <div className="page-container" style={{ paddingBottom: 'var(--spacing-xxl)' }}>
      {/* Page Header */}
      <div 
        style={{ 
          padding: '60px var(--spacing-lg) 40px',
          borderBottom: '1px solid var(--color-border)', 
          textAlign: 'center',
          backgroundColor: 'var(--color-bg-alt)'
        }}
      >
        <span style={{ fontSize: '11px', letterSpacing: '3px', color: 'var(--color-accent)', fontWeight: '600' }}>COLLECTION</span>
        <h1 style={{ fontSize: '32px', fontWeight: '300', letterSpacing: '4px', textTransform: 'uppercase', marginTop: '8px' }}>
          {selectedCategory === 'All' ? 'SHOP ALL' : selectedCategory.toUpperCase()}
        </h1>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '8px', fontWeight: '300' }}>
          Showing {filteredProducts.length} premium fashion items
        </p>
      </div>

      <div className="container-custom" style={{ marginTop: '40px' }}>
        <Row gutter={[40, 24]}>
          {/* Left Column: Filter Sidebar */}
          <Col xs={24} lg={6}>
            <div style={{ position: 'sticky', top: '100px', zIndex: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid var(--color-border)', paddingBottom: '12px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', letterSpacing: '1px', fontSize: '14px' }}>
                  <SlidersHorizontal size={16} /> FILTERS
                </span>
                <button 
                  onClick={handleResetFilters}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}
                >
                  <RotateCcw size={12} /> Reset
                </button>
              </div>

              {/* Collapsible Filter Accordions */}
              <Collapse 
                defaultActiveKey={['1', '2', '3', '4', '5']} 
                ghost 
                expandIconPlacement="end"
                items={[
                  {
                    key: '1',
                    label: <span style={{ fontWeight: '500', fontSize: '12px', letterSpacing: '1px' }}>SEARCH</span>,
                    children: (
                      <Input
                        placeholder="Search collection..."
                        value={searchQuery}
                        onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                        suffix={<Search size={16} color="var(--color-text-muted)" />}
                        style={{ borderRadius: 'var(--radius-sm)' }}
                      />
                    )
                  },
                  {
                    key: '2',
                    label: <span style={{ fontWeight: '500', fontSize: '12px', letterSpacing: '1px' }}>CATEGORIES</span>,
                    children: (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {categories.map(cat => (
                          <button
                            key={cat}
                            onClick={() => { setSelectedCategory(cat); setCurrentPage(1); }}
                            style={{
                              textAlign: 'left',
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              fontSize: '13px',
                              color: selectedCategory === cat ? 'var(--color-primary)' : 'var(--color-text-muted)',
                              fontWeight: selectedCategory === cat ? '600' : '400',
                              padding: '4px 0'
                            }}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    )
                  },
                  {
                    key: '3',
                    label: <span style={{ fontWeight: '500', fontSize: '12px', letterSpacing: '1px' }}>BRANDS</span>,
                    children: (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {brands.map(brnd => (
                          <button
                            key={brnd}
                            onClick={() => { setSelectedBrand(brnd); setCurrentPage(1); }}
                            style={{
                              textAlign: 'left',
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              fontSize: '13px',
                              color: selectedBrand === brnd ? 'var(--color-primary)' : 'var(--color-text-muted)',
                              fontWeight: selectedBrand === brnd ? '600' : '400',
                              padding: '4px 0'
                            }}
                          >
                            {brnd}
                          </button>
                        ))}
                      </div>
                    )
                  },
                  {
                    key: '4',
                    label: <span style={{ fontWeight: '500', fontSize: '12px', letterSpacing: '1px' }}>PRICE RANGE</span>,
                    children: (
                      <>
                        <Slider
                          range
                          min={0}
                          max={300}
                          value={priceRange}
                          onChange={(val) => { setPriceRange(val); setCurrentPage(1); }}
                          tooltip={{ formatter: (v) => `$${v}` }}
                        />
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '8px' }}>
                          <span>Min: ${priceRange[0]}</span>
                          <span>Max: ${priceRange[1]}</span>
                        </div>
                      </>
                    )
                  },
                  {
                    key: '5',
                    label: <span style={{ fontWeight: '500', fontSize: '12px', letterSpacing: '1px' }}>CUSTOMER RATING</span>,
                    children: (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {[5, 4, 3, 2].map((stars) => (
                          <button
                            key={stars}
                            onClick={() => { setSelectedRating(stars); setCurrentPage(1); }}
                            style={{
                              textAlign: 'left',
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px'
                            }}
                          >
                            <Rate disabled defaultValue={stars} style={{ fontSize: '13px' }} />
                            <span style={{ fontSize: '12px', color: selectedRating === stars ? 'var(--color-primary)' : 'var(--color-text-muted)', fontWeight: selectedRating === stars ? '600' : '400' }}>
                              & Up
                            </span>
                          </button>
                        ))}
                      </div>
                    )
                  }
                ]}
              />
            </div>
          </Col>

          {/* Right Column: Grid and Sorting */}
          <Col xs={24} lg={18}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
                Showing <strong>{filteredProducts.length}</strong> items
              </span>
              
              <Select 
                value={sortBy} 
                onChange={(val) => setSortBy(val)}
                style={{ width: '200px' }}
                popupMatchSelectWidth={false}
              >
                <Option value="default">Sort: Recommended</Option>
                <Option value="priceAsc">Price: Low to High</Option>
                <Option value="priceDesc">Price: High to Low</Option>
                <Option value="rating">Rating: Highest Rated</Option>
              </Select>
            </div>

            {loading ? (
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
                <Spin size="large" />
              </div>
            ) : paginatedProducts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 24px', color: 'var(--color-text-muted)', border: '1px dashed var(--color-border)' }}>
                <h3>No items found</h3>
                <p style={{ marginTop: '8px' }}>Try broadening your search query or relaxing your filters.</p>
                <Button type="primary" onClick={handleResetFilters} style={{ marginTop: '16px' }}>Clear All Filters</Button>
              </div>
            ) : (
              <>
                <Row gutter={[24, 40]}>
                  {paginatedProducts.map((product) => (
                    <Col xs={12} sm={12} md={8} key={product.id}>
                      <ProductCard product={product} />
                    </Col>
                  ))}
                </Row>

                {/* Pagination */}
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '60px' }}>
                  <Pagination
                    current={currentPage}
                    pageSize={pageSize}
                    total={filteredProducts.length}
                    onChange={(page) => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    showSizeChanger={false}
                  />
                </div>
              </>
            )}
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Shop;
