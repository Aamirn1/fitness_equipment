export const PRODUCTS = [
    {
        id: '1',
        title: 'Pak-Elite Treadmill',
        price: 1299.99,
        image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop',
        category: 'Treadmills',
        description: 'Professional grade treadmill for home use.',
        specs: ['3.5 HP Motor', '15% Incline', 'iFit Enabled']
    },
    {
        id: '2',
        title: 'Precision Boxing Gloves',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=1974&auto=format&fit=crop',
        category: 'Accessories',
        description: 'High-density foam for maximum protection.',
        specs: ['16oz', 'Genuine Leather', 'Wrist Support']
    },
    {
        id: '3',
        title: 'Industrial Heavy Bag',
        price: 249.99,
        image: 'https://images.unsplash.com/photo-1517438476312-10d79c6776e3?q=80&w=2071&auto=format&fit=crop',
        category: 'Boxing',
        description: 'Durable synthetic leather punching bag.',
        specs: ['100 lbs', 'Swivel Chain Included', 'Rip-stop Material']
    },
    {
        id: '4',
        title: 'Warrior Kettlebell Set',
        price: 159.99,
        image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop',
        category: 'Weights',
        description: 'Cast iron kettlebells for functional strength.',
        specs: ['Set of 3', 'Powder Coated', 'Flat Base']
    },
    {
        id: '5',
        title: 'Apex Adjustable Bench',
        price: 349.99,
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
        category: 'Benches',
        description: 'Commercial grade adjustable utility bench.',
        specs: ['6 Positions', '1000 lbs Capacity', 'Transport Wheels']
    },
    {
        id: '6',
        title: 'Nitro Rowing Machine',
        price: 899.99,
        image: 'https://images.unsplash.com/photo-1599058917233-57c0bc78bb31?q=80&w=2070&auto=format&fit=crop',
        category: 'Cardio',
        description: 'Magnetic resistance rower with LCD monitor.',
        specs: ['16 Levels', 'Foldable System', 'Silent Drive']
    }
];

export const CATEGORIES = [
    { id: '1', name: 'Treadmills', image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=500&auto=format&fit=crop' },
    { id: '2', name: 'Bikes', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=500&auto=format&fit=crop' },
    { id: '3', name: 'Boxing', image: 'https://images.unsplash.com/photo-1517438476312-10d79c6776e3?q=80&w=500&auto=format&fit=crop' },
    { id: '4', name: 'Weights', image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=500&auto=format&fit=crop' },
    { id: '5', name: 'Accessories', image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=500&auto=format&fit=crop' }
];

export const getProducts = () => Promise.resolve(PRODUCTS);
export const getCategories = () => Promise.resolve(CATEGORIES);
export const getProductById = (id) => Promise.resolve(PRODUCTS.find(p => p.id === id));
