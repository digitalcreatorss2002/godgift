import React, { useState, useEffect } from 'react';
import Header from './components/common/Header';
import AnnouncementBar from './components/common/AnnouncementBar';
import Footer from './components/common/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import CategoriesPage from './pages/CategoriesPage';
import CollectionsPage from './pages/CollectionsPage';
import CollectionDetailPage from './pages/CollectionDetailPage';
import ProductDetailPage from './pages/ProductDetailPage';
import NewArrivalsPage from './pages/NewArrivalsPage';
import CorporateGiftingPage from './pages/CorporateGiftingPage';
import AboutUsPage from './pages/AboutUsPage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';
import ReturnsPage from './pages/ReturnsPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ProfilePage from './pages/ProfilePage';
import WishlistPage from './pages/WishlistPage';
import AuthModal from './components/common/AuthModal';
import HeroProductPopup from './components/ecommerce/HeroProductPopup';
import MobileBottomNav from './components/common/MobileBottomNav';
import B2BEnquirySection from './components/common/B2BEnquirySection';
import FloatingSupportWidget from './components/common/FloatingSupportWidget';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [profileSection, setProfileSection] = useState('orders');
  const [profileNavTick, setProfileNavTick] = useState(0);
  const [selectedCollectionId, setSelectedCollectionId] = useState('paintings');
  const [selectedProductId, setSelectedProductId] = useState(1);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [selectedSubSubcategory, setSelectedSubSubcategory] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('gga_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // Cart & Wishlist State (Persisted in localStorage across page refreshes)
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('gga_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const saved = localStorage.getItem('gga_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      const saved = localStorage.getItem('gga_coupon');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem('gga_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('gga_wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem('gga_coupon', JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem('gga_coupon');
    }
  }, [appliedCoupon]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  // Unified Path & Hash Route Synchronizer (Supports Clean URLs without #)
  useEffect(() => {
    const syncRouteFromLocation = () => {
      const path = window.location.pathname.replace(/\/$/, '').toLowerCase();
      const hash = window.location.hash.toLowerCase();

      // Check path or hash
      const activeRoute = path !== '' ? path : (hash ? hash.replace('#', '/') : '/');

      if (activeRoute === '/cart' || hash === '#cart') setCurrentPage('cart');
      else if (activeRoute === '/checkout' || hash === '#checkout') setCurrentPage('checkout');
      else if (activeRoute === '/orders' || hash === '#orders') {
        setProfileSection('orders');
        setCurrentPage('orders');
      }
      else if (activeRoute === '/profile' || hash === '#profile') {
        setProfileSection('profile');
        setCurrentPage('profile');
      }
      else if (activeRoute === '/wishlist' || hash === '#wishlist') setCurrentPage('wishlist');
      else if (activeRoute === '/new-arrivals' || activeRoute === '/bestsellers' || hash === '#new-arrivals' || hash === '#bestsellers') setCurrentPage('new-arrivals');
      else if (activeRoute === '/categories' || hash === '#categories') setCurrentPage('categories');
      else if (activeRoute === '/collections' || hash === '#collections') setCurrentPage('collections');
      else if (activeRoute === '/shop' || hash === '#shop') setCurrentPage('shop');
      else if (activeRoute === '/b2b-enquiry' || activeRoute === '/corporate-gifting' || hash === '#b2b-enquiry' || hash === '#corporate-gifting') setCurrentPage('b2b-enquiry');
      else if (activeRoute === '/about' || hash === '#about') setCurrentPage('about');
      else if (activeRoute === '/contact' || hash === '#contact') setCurrentPage('contact');
      else if (activeRoute === '/terms' || hash === '#terms') setCurrentPage('terms');
      else if (activeRoute === '/returns' || hash === '#returns') setCurrentPage('returns');
      else if (activeRoute.startsWith('/collection') || hash.startsWith('#collection') || activeRoute.startsWith('/category') || hash.startsWith('#category')) {
        let routeContent = activeRoute.startsWith('/collection') ? activeRoute.replace('/collection', '') : (activeRoute.startsWith('/category') ? activeRoute.replace('/category', '') : (hash.startsWith('#collection') ? hash.replace('#collection', '') : hash.replace('#category', '')));
        routeContent = routeContent.replace(/^[-/]/, '');
        let colId = routeContent.split('?')[0];
        let subCat = null;
        let subSubCat = null;

        const searchStr = window.location.search || (routeContent.includes('?') ? '?' + routeContent.split('?')[1] : '');
        if (searchStr) {
          const sp = new URLSearchParams(searchStr);
          subCat = sp.get('sub') ? sp.get('sub').trim() : null;
          subSubCat = sp.get('subsub') ? sp.get('subsub').trim() : null;
        }
        colId = decodeURIComponent(colId).trim();

        setSelectedCollectionId(colId || 'paintings');
        setSelectedSubcategory(subCat);
        setSelectedSubSubcategory(subSubCat);
        setCurrentPage('collection-detail');
      } else if (activeRoute.startsWith('/product') || hash.startsWith('#product')) {
        let rawId = activeRoute.startsWith('/product') ? activeRoute.replace('/product', '') : hash.replace('#product', '');
        rawId = rawId.replace(/^[-/]/, '');
        const pId = Number(rawId);
        if (pId > 0) {
          setSelectedProductId(pId);
          setCurrentPage('product-detail');
        } else {
          setCurrentPage('home');
        }
      } else {
        setCurrentPage('home');
      }
    };

    window.addEventListener('popstate', syncRouteFromLocation);
    window.addEventListener('hashchange', syncRouteFromLocation);
    syncRouteFromLocation();
    return () => {
      window.removeEventListener('popstate', syncRouteFromLocation);
      window.removeEventListener('hashchange', syncRouteFromLocation);
    };
  }, []);

  // Always scroll to top when switching pages, collections, or products
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage, selectedCollectionId, selectedProductId]);

  // Central Navigation Handler (Pushes Clean Path URLs)
  const handleNavigate = (target) => {
    if (!target) return;
    let targetPath = '/';

    if (target.startsWith('collection-') || target.startsWith('category-')) {
      const targetContent = target.replace(/^(collection-|category-)/, '').trim();
      let colId = targetContent.split('?')[0].trim();
      let subCat = null;
      let subSubCat = null;

      if (targetContent.includes('?')) {
        const sp = new URLSearchParams(targetContent.split('?')[1]);
        subCat = sp.get('sub') ? sp.get('sub').trim() : null;
        subSubCat = sp.get('subsub') ? sp.get('subsub').trim() : null;
      }

      setSelectedCollectionId(colId);
      setSelectedSubcategory(subCat);
      setSelectedSubSubcategory(subSubCat);
      setCurrentPage('collection-detail');

      const queryParams = new URLSearchParams();
      if (subCat) queryParams.set('sub', subCat);
      if (subSubCat) queryParams.set('subsub', subSubCat);
      const qStr = queryParams.toString();
      targetPath = qStr ? `/collection/${colId}?${qStr}` : `/collection/${colId}`;
    } else if (target.startsWith('product-')) {
      const prodId = Number(target.replace('product-', ''));
      setSelectedProductId(prodId);
      setCurrentPage('product-detail');
      targetPath = `/product/${prodId}`;
    } else if (target === 'orders') {
      setProfileSection('orders');
      setProfileNavTick(t => t + 1);
      setCurrentPage('orders');
      targetPath = '/orders';
    } else if (target === 'profile') {
      setProfileSection('profile');
      setProfileNavTick(t => t + 1);
      setCurrentPage('profile');
      targetPath = '/profile';
    } else if (target === 'corporate-gifting' || target === 'b2b-enquiry') {
      setCurrentPage('b2b-enquiry');
      targetPath = '/b2b-enquiry';
    } else if (target === 'home') {
      setCurrentPage('home');
      targetPath = '/';
    } else {
      setCurrentPage(target);
      targetPath = `/${target}`;
    }

    try {
      window.history.pushState(null, '', targetPath);
    } catch (e) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart & Product Action Handlers
  const handleAddToCart = (product, quantity = 1, variant = null) => {
    const sizeLabel = variant?.size || null;
    const colorLabel = variant?.color || null;
    const variantParts = [];
    if (sizeLabel) variantParts.push(`Size: ${sizeLabel}`);
    if (colorLabel) variantParts.push(`Color: ${colorLabel}`);
    const variantLabel = variantParts.join(' | ');
    const cartKey = variantLabel ? `${product.id}::${variantLabel}` : String(product.id);

    const adjustedProduct = variant
      ? {
          ...product,
          price: variant.price != null ? Number(variant.price) : Number(product.price),
          originalPrice: variant.original_price != null
            ? Number(variant.original_price)
            : (product.originalPrice || product.original_price || null),
          image: variant.image || product.image
        }
      : product;

    setCartItems(prev => {
      const existing = prev.find(item => (item.cartKey || String(item.product.id)) === cartKey);
      return existing
        ? prev.map(item =>
            (item.cartKey || String(item.product.id)) === cartKey
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [...prev, { cartKey, product: adjustedProduct, variantLabel, quantity }];
    });
  };

  const handleUpdateCartQuantity = (cartKeyOrId, newQuantity) => {
    setCartItems(prev =>
      prev.map(item =>
        (item.cartKey || String(item.product.id)) === String(cartKeyOrId)
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const handleRemoveFromCart = (cartKeyOrId) => {
    setCartItems(prev =>
      prev.filter(item => (item.cartKey || String(item.product.id)) !== String(cartKeyOrId))
    );
  };

  const handleToggleWishlist = (product) => {
    setWishlistItems(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const handleSelectProduct = (prod) => {
    const id = typeof prod === 'object' ? prod.id : prod;
    handleNavigate(`product-${id}`);
  };

  const handleSelectCollection = (colId) => {
    handleNavigate(`collection-${colId}`);
  };

  // Dynamic View Renderer
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'cart':
        return (
          <CartPage 
            cartItems={cartItems} 
            onUpdateQuantity={handleUpdateCartQuantity} 
            onRemoveItem={handleRemoveFromCart} 
            onClearCart={() => setCartItems([])} 
            onNavigate={handleNavigate} 
            currentUser={currentUser}
            onOpenAuthModal={() => setIsAuthOpen(true)}
            appliedCoupon={appliedCoupon}
            onApplyCoupon={(c) => setAppliedCoupon(c)}
            onRemoveCoupon={() => setAppliedCoupon(null)}
          />
        );
      case 'checkout':
        return (
          <CheckoutPage 
            cartItems={cartItems} 
            onNavigate={handleNavigate} 
            onClearCart={() => setCartItems([])} 
            currentUser={currentUser}
            appliedCoupon={appliedCoupon}
            onRemoveCoupon={() => setAppliedCoupon(null)}
            onOpenAuthModal={() => setIsAuthOpen(true)}
          />
        );
      case 'profile':
      case 'orders':
        return <ProfilePage currentUser={currentUser} initialTab={profileSection} navTick={profileNavTick} onLogout={() => { localStorage.removeItem('gga_user'); setCurrentUser(null); }} onNavigate={handleNavigate} onUpdateUser={(u) => setCurrentUser(u)} />;
      case 'wishlist':
        return <WishlistPage wishlistItems={wishlistItems} onAddToCart={handleAddToCart} onSelectProduct={handleSelectProduct} onNavigate={handleNavigate} onToggleWishlist={handleToggleWishlist} currentUser={currentUser} onOpenAuthModal={() => setIsAuthOpen(true)} />;
      case 'product-detail':
        return <ProductDetailPage productId={selectedProductId} onBack={() => handleNavigate('shop')} onAddToCart={handleAddToCart} onSelectProduct={handleSelectProduct} />;
      case 'new-arrivals':
      case 'bestsellers':
        return <NewArrivalsPage onAddToCart={handleAddToCart} onQuickView={handleSelectProduct} onToggleWishlist={handleToggleWishlist} wishlistItems={wishlistItems} />;
      case 'b2b-enquiry':
      case 'corporate-gifting':
        return <CorporateGiftingPage onNavigate={handleNavigate} onAddToCart={handleAddToCart} onSelectProduct={handleSelectProduct} />;
      case 'about':
        return <AboutUsPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;
      case 'terms':
        return <TermsPage onNavigate={handleNavigate} />;
      case 'returns':
        return <ReturnsPage onNavigate={handleNavigate} />;
      case 'categories':
        return <CategoriesPage onSelectCategory={(catId) => handleSelectCollection(catId)} />;
      case 'collection-detail':
        return <CollectionDetailPage collectionId={selectedCollectionId} selectedSubcategory={selectedSubcategory} selectedSubSubcategory={selectedSubSubcategory} onBackToCollections={(targetRoute) => handleNavigate(targetRoute || 'collections')} onAddToCart={handleAddToCart} onSelectProduct={handleSelectProduct} onToggleWishlist={handleToggleWishlist} wishlistItems={wishlistItems} />;
      case 'collections':
        return <CollectionsPage onSelectCollection={handleSelectCollection} onAddToCart={handleAddToCart} />;
      case 'shop':
        return <ShopPage onAddToCart={handleAddToCart} onQuickView={handleSelectProduct} onToggleWishlist={handleToggleWishlist} wishlistItems={wishlistItems} />;
      default:
        return <HomePage onAddToCart={handleAddToCart} onSelectCollection={handleSelectCollection} onQuickView={handleSelectProduct} onToggleWishlist={handleToggleWishlist} wishlistItems={wishlistItems} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-body font-sans selection:bg-primary selection:text-white">
      <AnnouncementBar />
      <Header 
        cartCount={cartCount} 
        wishlistCount={wishlistCount}
        currentPage={currentPage}
        activeTab={currentPage}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={() => {
          localStorage.removeItem('gga_user');
          setCurrentUser(null);
        }}
      />
      <main className="flex-1 pb-16 md:pb-0">
        {renderCurrentPage()}
      </main>

      {/* Global B2B Bulk Enquiry Section on EVERY Page */}
      <B2BEnquirySection />

      <Footer onNavigate={handleNavigate} />

      {/* Mobile-Only Native App Style Bottom Navigation Bar */}
      <MobileBottomNav
        currentPage={currentPage}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(user) => setCurrentUser(user)}
      />
      <HeroProductPopup
        onAddToCart={handleAddToCart}
        onSelectProduct={handleSelectProduct}
      />
      <FloatingSupportWidget />
    </div>
  );
}