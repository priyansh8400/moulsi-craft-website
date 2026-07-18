import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Banner, Constants } from '../types';
import { read, utils } from 'xlsx';

interface ProductsContextType {
  products: Product[];
  banners: Banner[];
  categories: string[];
  constants: Constants;
  loading: boolean;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  updateBanner: (banner: Banner) => void;
  updateConstants: (newConstants: Constants) => void;
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

const DEFAULT_CONSTANTS: Constants = {
  brandName: 'Moulshi Crafts',
  brandSubtitle: 'Handcrafted with Love',
  studioLocation: 'Lucknow, Uttar Pradesh, India',
  studioAddress: 'Plot 45, Lane 3, Vaishali Nagar, Lucknow, Uttar Pradesh - 226001',
  supportEmail: 'hello@moulshicrafts.com',
  supportPhone: '+91 98765 43210',
  whatsappText: 'Hi Moulshi Crafts! I have a query about your handmade products.',
  instagramLink: 'https://instagram.com',
  aboutStory: 'Born out of a small backyard studio in Lucknow, Moulshi Crafts was founded with a singular purpose: to preserve traditional Indian craft techniques while adapting them into cute, minimal, and modern aesthetics.',
  aboutMission: 'To design, create, and distribute top-tier handcrafted products that bring instant cheer, replacing plastic home accessories with eco-conscious, yarn-spun alternatives.',
  aboutVision: 'To build a globally recognized Indian handmade brand that champions local artisan livelihoods and leads the sustainable home decor revolution.',
  aboutValues: 'Ethical fair trade practices, transparency in material sourcing, zero-waste biodegradable packaging, and absolute premium build quality for long-lasting use.',
  handmadeProcess: [
    {
      title: 'Design & Concept',
      description: 'We draw sketches inspired by cozy designs, cute floral textures, and vibrant Indian folk art, choosing pastel colour cards to match modern homes.'
    },
    {
      title: 'Ethical Sourcing',
      description: 'We procure 100% natural organic milk cotton yarns, local terracotta clays, and MDF wood panels directly from native weavers and clay pot makers.'
    },
    {
      title: 'Intricate Handcrafting',
      description: 'Our skilled craftspeople stitch, mould, paint, and assemble every item manually. A single crochet rose bouquet requires up to 6 hours of knitting!'
    },
    {
      title: 'Lovingly Wrapped',
      description: 'We pack each order in recycled craft paper boxes, tied with rustic jute twine and a personalized handwritten thank-you card.'
    }
  ]
};

export const ProductsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [constants, setConstants] = useState<Constants>(DEFAULT_CONSTANTS);
  const [loading, setLoading] = useState(true);

  // Default Categories
  const categories = [
    'Clips',
    'Clutchers',
    'Flowers',
    'Lippan Art',
    'Keychains',
    'Dancing Flower Pots',
    'Hairbands',
    'Lamps',
    'Other Products'
  ];

  useEffect(() => {
    const loadStaticData = async () => {
      try {
        const localProducts = localStorage.getItem('moulshi_products_override');
        const localBanners = localStorage.getItem('moulshi_banners_override');
        const localConstants = localStorage.getItem('moulshi_constants_override');

        // Products loading
        if (localProducts) {
          setProducts(JSON.parse(localProducts));
        } else {
          const res = await fetch('/data/products.xlsx');
          const arrayBuffer = await res.arrayBuffer();
          const data = new Uint8Array(arrayBuffer);
          const workbook = read(data, { type: 'array' });
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];
          const excelRows = utils.sheet_to_json<any>(worksheet);

          const parsedProducts: Product[] = excelRows.map((row: any) => {
            const name = row['Product Name'] || '';
            const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
            return {
              id: slug || `prod-${Date.now()}`,
              productName: name,
              category: row['Category'] || 'Other Products',
              description: row['Description'] || '',
              price: Number(row['Price']) || 0,
              offerPrice: row['Offer Price'] ? Number(row['Offer Price']) : undefined,
              stock: Number(row['Stock']) || 0,
              sku: row['SKU'] || '',
              material: row['Material'] || undefined,
              colour: row['Colour'] || undefined,
              size: row['Size'] || undefined,
              handmade: String(row['Handmade']).toUpperCase() === 'TRUE',
              customizable: String(row['Customizable']).toUpperCase() === 'TRUE',
              careInstructions: row['Care Instructions'] || undefined,
              deliveryTime: row['Delivery Time'] || undefined,
              imagePath: row['Image Path'] || 'moulsi images/images.jpg'
            };
          });

          setProducts(parsedProducts);
          localStorage.setItem('moulshi_products_override', JSON.stringify(parsedProducts));
        }

        // Banners loading
        if (localBanners) {
          setBanners(JSON.parse(localBanners));
        } else {
          const res = await fetch('/data/banners.json');
          const data = await res.json();
          setBanners(data);
          localStorage.setItem('moulshi_banners_override', JSON.stringify(data));
        }

        // Constants loading
        if (localConstants) {
          setConstants(JSON.parse(localConstants));
        } else {
          const res = await fetch('/data/constant_texts.json');
          const data = await res.json();
          setConstants(data);
          localStorage.setItem('moulshi_constants_override', JSON.stringify(data));
        }
      } catch (err) {
        console.error('Failed to load static shop data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadStaticData();
  }, []);

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('moulshi_products_override', JSON.stringify(newProducts));
  };

  const saveBanners = (newBanners: Banner[]) => {
    setBanners(newBanners);
    localStorage.setItem('moulshi_banners_override', JSON.stringify(newBanners));
  };

  const addProduct = (productDetails: Omit<Product, 'id'>) => {
    const slug = productDetails.productName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const newProduct: Product = {
      ...productDetails,
      id: slug || `prod-${Date.now()}`
    };
    saveProducts([newProduct, ...products]);
  };

  const updateProduct = (updatedProduct: Product) => {
    saveProducts(products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)));
  };

  const deleteProduct = (productId: string) => {
    saveProducts(products.filter((p) => p.id !== productId));
  };

  const updateBanner = (updatedBanner: Banner) => {
    saveBanners(banners.map((b) => (b.id === updatedBanner.id ? updatedBanner : b)));
  };

  const updateConstants = (newConstants: Constants) => {
    setConstants(newConstants);
    localStorage.setItem('moulshi_constants_override', JSON.stringify(newConstants));
  };

  return (
    <ProductsContext.Provider
      value={{
        products,
        banners,
        categories,
        constants,
        loading,
        addProduct,
        updateProduct,
        deleteProduct,
        updateBanner,
        updateConstants
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductsProvider');
  }
  return context;
};
