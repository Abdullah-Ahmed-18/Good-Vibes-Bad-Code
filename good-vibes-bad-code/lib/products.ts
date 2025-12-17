export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
}

export const products: Product[] = [
    {
        id: '1',
        name: 'Dehydrated Water',
        description: 'Just add water! The perfect solution for thirst on the go. Lightweight, portable, and completely taste-free until rehydration.',
        price: 19.99,
        image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&q=80&w=800' // Empty glass/water bottle
    },
    {
        id: '2',
        name: 'Inflatable Dartboard',
        description: 'Safety first! Guarantee no sharp object injuries. Darts not included (for safety).',
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800' // Dartboard or similar
    },
    {
        id: '3',
        name: 'Left-Handed Screwdriver',
        description: 'Specifically engineered for the sinister 10% of the population. Rotates counter-clockwise for maximum efficiency.',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?auto=format&fit=crop&q=80&w=800' // Tools
    },
    {
        id: '4',
        name: 'Solar Powered Flashlight',
        description: 'Never run out of battery during the day! (Note: Not effective at night without external light source).',
        price: 15.00,
        image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&q=80&w=800' // Flashlight
    },
    {
        id: '5',
        name: 'Waterproof Tea Bag',
        description: 'No more soggy tea bags! Keeps the tea leaves perfectly dry while submerged in boiling water.',
        price: 9.99,
        image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=800' // Tea
    },
    {
        id: '6',
        name: 'Invisible Ink Printer Cartridge',
        description: 'Ideal for secret documents. Print pages that look completely blank to the naked eye.',
        price: 99.99,
        image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=800' // Printer/Cartridge
    }
];
