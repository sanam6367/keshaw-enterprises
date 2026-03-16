// =============================================
// KESHAW ENTERPRISES - PRODUCT DATA
// Road Construction Spare Parts Catalog
// =============================================

import { categoryMeta } from './site';

export const baseProducts = [
    // ========== MILLING MACHINE PARTS ==========
    {
        id: 'mm-001',
        name: 'Milling Machine Picks W7',
        slug: 'milling-machine-picks-w7',
        partNumber: 'W7',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'High-quality tungsten carbide picks designed for milling machines. These picks offer excellent wear resistance and durability for road surface milling operations.',
        images: ['/Images/keshaw enterprises/milling machine/PICKS W7.jpeg'],
        specifications: {
            'Material': 'Tungsten Carbide',
            'Model': 'W7',
            'Compatibility': 'Wirtgen, Bomag, Caterpillar',
            'Application': 'Road Milling',
        },
        inStock: true,
        featured: true,
    },
    {
        id: 'mm-002',
        name: 'Pick Support',
        slug: 'pick-support',
        partNumber: 'PS-001',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Heavy-duty pick support holders for milling drums. Precision manufactured for optimal pick retention and easy replacement.',
        images: ['/Images/keshaw enterprises/milling machine/PICK SUPPORT.jpeg'],
        specifications: {
            'Material': 'Hardened Steel',
            'Finish': 'Heat Treated',
            'Compatibility': 'Universal Milling Machines',
        },
        inStock: true,
        featured: true,
    },
    {
        id: 'mm-003',
        name: 'Milling Machine Picks',
        slug: 'milling-machine-picks',
        partNumber: 'PICKS-STD',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Standard milling picks for cold milling machines. Engineered for aggressive cutting performance.',
        images: ['/Images/keshaw enterprises/milling machine/PICKS.jpeg'],
        specifications: {
            'Material': 'Carbide Tipped',
            'Type': 'Standard Profile',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-004',
        name: 'Ejector',
        slug: 'ejector',
        partNumber: 'EJ-001',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Pick ejector tool for quick and easy removal of worn picks from the milling drum.',
        images: ['/Images/keshaw enterprises/milling machine/EJECTOR.png'],
        specifications: {
            'Material': 'Tool Steel',
            'Type': 'Manual Ejector',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-005',
        name: 'Ejector Drift for Picks',
        slug: 'ejector-drift-for-picks',
        partNumber: '45275',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Professional grade ejector drift for pick removal. Multiple images show different angles.',
        images: [
            '/Images/keshaw enterprises/milling machine/EJECTOR DRIFT FOR PICKS 45275/EJECTOR DRIFT FOR PICKS.jpeg',
            '/Images/keshaw enterprises/milling machine/EJECTOR DRIFT FOR PICKS 45275/EJECTOR DRIFT.jpeg',
            '/Images/keshaw enterprises/milling machine/EJECTOR DRIFT FOR PICKS 45275/14.jpg',
            '/Images/keshaw enterprises/milling machine/EJECTOR DRIFT FOR PICKS 45275/15.jpg',
        ],
        specifications: {
            'Part Number': '45275',
            'Material': 'Hardened Steel',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-006',
        name: 'Coil',
        slug: 'coil-milling-machine',
        partNumber: 'COIL-001',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Electromagnetic coil for milling machine control systems. OEM quality replacement part.',
        images: ['/Images/keshaw enterprises/milling machine/COIL.png'],
        specifications: {
            'Type': 'Electromagnetic',
            'Voltage': '24V DC',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-007',
        name: 'Coupling',
        slug: 'coupling-milling-machine',
        partNumber: 'CPL-MM-001',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Drive coupling for milling machine power transmission. Precision balanced for smooth operation.',
        images: ['/Images/keshaw enterprises/milling machine/COUPLING.png'],
        specifications: {
            'Type': 'Flexible Coupling',
            'Material': 'Steel/Rubber',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-008',
        name: 'Drive Pulley B400',
        slug: 'drive-pulley-b400',
        partNumber: 'B400',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Conveyor drive pulley for milling machine material handling systems.',
        images: ['/Images/keshaw enterprises/milling machine/DRIVE PULLEY B400.png'],
        specifications: {
            'Model': 'B400',
            'Type': 'Drive Pulley',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-009',
        name: 'Edge Protector 3-ER',
        slug: 'edge-protector-3er',
        partNumber: '3-ER',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Edge protector for milling drum protection. Prevents damage during operation.',
        images: ['/Images/keshaw enterprises/milling machine/EDGE PROTECTOR 3-ER.png'],
        specifications: {
            'Model': '3-ER',
            'Material': 'Hardened Steel',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-010',
        name: 'Filter',
        slug: 'filter-milling-machine',
        partNumber: 'FLT-MM-001',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'High-efficiency filter for milling machine hydraulic systems.',
        images: ['/Images/keshaw enterprises/milling machine/FILTER.png'],
        specifications: {
            'Type': 'Hydraulic Filter',
            'Filtration': '10 Micron',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-011',
        name: 'Flange',
        slug: 'flange-milling-machine',
        partNumber: 'FLG-001',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Heavy-duty flange for milling machine component mounting.',
        images: ['/Images/keshaw enterprises/milling machine/FLANGE.jpeg'],
        specifications: {
            'Material': 'Cast Iron',
            'Finish': 'Machined',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-012',
        name: 'Guide Roller',
        slug: 'guide-roller',
        partNumber: 'GR-001',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Conveyor guide roller for smooth material transport.',
        images: ['/Images/keshaw enterprises/milling machine/GUIDE ROLLER.jpeg'],
        specifications: {
            'Type': 'Guide Roller',
            'Bearing': 'Sealed Ball Bearing',
        },
        inStock: true,
        featured: true,
    },
    {
        id: 'mm-013',
        name: 'Joystick Control',
        slug: 'joystick-control',
        partNumber: 'JSC-001',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Precision joystick control unit for milling machine operation.',
        images: ['/Images/keshaw enterprises/milling machine/JOYSTICK CONTROL.png'],
        specifications: {
            'Type': 'Proportional Joystick',
            'Axes': '2-Axis',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-014',
        name: 'Nozzle Unit',
        slug: 'nozzle-unit',
        partNumber: '71765',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Water spray nozzle unit for dust suppression during milling operations.',
        images: [
            '/Images/keshaw enterprises/milling machine/NOZZLE UNIT 71765/NOZZLE UNIT.png',
            '/Images/keshaw enterprises/milling machine/NOZZLE UNIT 71765/16.jpg',
            '/Images/keshaw enterprises/milling machine/NOZZLE UNIT 71765/17.jpg',
            '/Images/keshaw enterprises/milling machine/NOZZLE UNIT 71765/18.jpg',
        ],
        specifications: {
            'Part Number': '71765',
            'Type': 'Spray Nozzle',
        },
        inStock: true,
        featured: true,
    },
    {
        id: 'mm-015',
        name: 'Plug HT11 & HT22',
        slug: 'plug-ht11-ht22',
        partNumber: 'HT11/HT22',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Hydraulic plug for HT11 and HT22 sealing applications.',
        images: ['/Images/keshaw enterprises/milling machine/PLUG HT11 & HT22.jpeg'],
        specifications: {
            'Models': 'HT11, HT22',
            'Type': 'Hydraulic Plug',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-016',
        name: 'Bottom Part Sealing HT22',
        slug: 'bottom-part-sealing-ht22',
        partNumber: 'HT22-SEAL',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Bottom sealing component for HT22 milling machine models.',
        images: ['/Images/keshaw enterprises/milling machine/BOTTOM PART SEALING HT22.jpeg'],
        specifications: {
            'Model': 'HT22',
            'Type': 'Sealing Part',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-017',
        name: 'Scraper',
        slug: 'scraper-milling-machine',
        partNumber: 'SCR-001',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Conveyor belt scraper for material removal and belt cleaning.',
        images: ['/Images/keshaw enterprises/milling machine/SCRAPER.png'],
        specifications: {
            'Type': 'Belt Scraper',
            'Material': 'Polyurethane/Steel',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-018',
        name: 'Sealing Ring',
        slug: 'sealing-ring',
        partNumber: 'SR-001',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'High-quality sealing ring for milling machine hydraulic components.',
        images: ['/Images/keshaw enterprises/milling machine/SELING RING.jpeg'],
        specifications: {
            'Material': 'NBR/Viton',
            'Type': 'O-Ring Seal',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-019',
        name: 'Supporting Roller Conveyor',
        slug: 'supporting-roller-conveyor',
        partNumber: 'SRC-001',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Supporting rollers for milling machine conveyor belt systems.',
        images: ['/Images/keshaw enterprises/milling machine/SUPPORTING ROLLER CONVEYOR.png'],
        specifications: {
            'Type': 'Supporting Roller',
            'Bearing': 'Heavy Duty',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-020',
        name: 'Water Filter',
        slug: 'water-filter-milling',
        partNumber: 'WF-MM-001',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Water filtration system for milling machine dust suppression.',
        images: ['/Images/keshaw enterprises/milling machine/WATER FILTER.jpg'],
        specifications: {
            'Type': 'Water Filter',
            'Flow Rate': 'High Capacity',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'mm-021',
        name: 'Water Pump',
        slug: 'water-pump-milling',
        partNumber: 'WP-MM-001',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'High-pressure water pump for milling machine spray systems.',
        images: ['/Images/keshaw enterprises/milling machine/WATER PUMP.png'],
        specifications: {
            'Type': 'Centrifugal Pump',
            'Pressure': 'High Pressure',
        },
        inStock: true,
        featured: true,
    },
    {
        id: 'mm-022',
        name: 'Wire Rope',
        slug: 'wire-rope',
        partNumber: 'WR-001',
        category: 'milling-machine',
        categoryName: 'Milling Machine',
        description: 'Heavy-duty wire rope for milling machine lifting and control systems.',
        images: ['/Images/keshaw enterprises/milling machine/WIRE ROPE.jpeg'],
        specifications: {
            'Material': 'Galvanized Steel',
            'Type': '6x19 Construction',
        },
        inStock: true,
        featured: false,
    },
    // ========== ROAD ROLLER PARTS ==========
    {
        id: 'rr-001',
        name: 'Hub Version',
        slug: 'hub-version',
        partNumber: 'HUB-V001',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'High-quality hub assembly for road roller wheels. Precision manufactured for durability.',
        images: ['/Images/keshaw enterprises/road roller/HUB VERSION.png'],
        specifications: {
            'Type': 'Wheel Hub',
            'Material': 'Cast Steel',
        },
        inStock: true,
        featured: true,
    },
    {
        id: 'rr-002',
        name: 'Coupling',
        slug: 'coupling-road-roller',
        partNumber: 'CPL-RR-001',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'Drive coupling for road roller power transmission systems.',
        images: ['/Images/keshaw enterprises/road roller/COUPLING.png'],
        specifications: {
            'Type': 'Flexible Coupling',
            'Material': 'Steel/Rubber',
        },
        inStock: true,
        featured: true,
    },
    {
        id: 'rr-003',
        name: 'Coupling PTR',
        slug: 'coupling-ptr',
        partNumber: 'CPL-PTR',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'PTR model coupling for pneumatic tire roller applications.',
        images: ['/Images/keshaw enterprises/road roller/COUPLING PTR.png'],
        specifications: {
            'Type': 'PTR Coupling',
            'Application': 'Pneumatic Tire Roller',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'rr-004',
        name: 'Fan',
        slug: 'fan-road-roller',
        partNumber: 'FAN-RR-001',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'Engine cooling fan for road roller cooling systems.',
        images: ['/Images/keshaw enterprises/road roller/FAN.jpg'],
        specifications: {
            'Type': 'Cooling Fan',
            'Material': 'Composite/Metal',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'rr-005',
        name: 'Backup Alarm',
        slug: 'backup-alarm',
        partNumber: 'BA-001',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'Safety backup alarm for road roller reverse warning.',
        images: ['/Images/keshaw enterprises/road roller/Backup Alarm.jpg'],
        specifications: {
            'Type': 'Backup Warning',
            'Sound Level': '97-112 dB',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'rr-006',
        name: 'HYD Pump Drive Coupling',
        slug: 'hyd-pump-drive-coupling',
        partNumber: 'HPDC-001',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'Hydraulic pump drive coupling for road roller hydraulic systems.',
        images: ['/Images/keshaw enterprises/road roller/HYD PUMP DRIVE COUPLING.jpeg'],
        specifications: {
            'Type': 'Hydraulic Coupling',
            'Application': 'Pump Drive',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'rr-007',
        name: 'Ignition Switch',
        slug: 'ignition-switch',
        partNumber: 'IS-001',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'OEM quality ignition switch for road roller starting systems.',
        images: ['/Images/keshaw enterprises/road roller/IGNITION SWITCH.jpeg'],
        specifications: {
            'Type': 'Key Switch',
            'Positions': '3-Position',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'rr-008',
        name: 'Manual Pump',
        slug: 'manual-pump',
        partNumber: 'MP-001',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'Manual hydraulic pump for emergency and maintenance operations.',
        images: ['/Images/keshaw enterprises/road roller/MANUAL PUMP.png'],
        specifications: {
            'Type': 'Hand Pump',
            'Output': 'Hydraulic',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'rr-009',
        name: 'Operator Platform Rubber Metal Buffer',
        slug: 'operator-platform-buffer',
        partNumber: 'OPRMB-001',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'Vibration dampening buffer for operator platform comfort.',
        images: ['/Images/keshaw enterprises/road roller/OPERATOR PLATFORM RUBBER METAL BUFFER.jpg'],
        specifications: {
            'Type': 'Vibration Buffer',
            'Material': 'Rubber/Metal',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'rr-010',
        name: 'Pneumatic Tyre Roller',
        slug: 'pneumatic-tyre-roller',
        partNumber: 'PTR-001',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'Complete pneumatic tire roller assembly for road compaction.',
        images: ['/Images/keshaw enterprises/road roller/Pneumatic tyre roller.png'],
        specifications: {
            'Type': 'PTR Assembly',
            'Application': 'Compaction',
        },
        inStock: true,
        featured: true,
    },
    {
        id: 'rr-011',
        name: 'Set of Bevel Wheels',
        slug: 'set-of-bevel-wheels',
        partNumber: 'SBW-001',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'Matched set of bevel gears for road roller differential systems.',
        images: ['/Images/keshaw enterprises/road roller/SET OF BEVEL WHEELS.jpeg'],
        specifications: {
            'Type': 'Bevel Gear Set',
            'Ratio': 'OEM Specification',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'rr-012',
        name: 'Soil Compactor',
        slug: 'soil-compactor',
        partNumber: 'SC-001',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'Heavy-duty soil compactor roller for earthwork applications.',
        images: ['/Images/keshaw enterprises/road roller/Soil compactor.png'],
        specifications: {
            'Type': 'Vibratory Compactor',
            'Application': 'Soil Compaction',
        },
        inStock: true,
        featured: true,
    },
    {
        id: 'rr-013',
        name: 'Stop Cock',
        slug: 'stop-cock',
        partNumber: 'STC-001',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'Hydraulic stop cock valve for fluid control systems.',
        images: ['/Images/keshaw enterprises/road roller/STOP COCK.png'],
        specifications: {
            'Type': 'Ball Valve',
            'Material': 'Brass/Steel',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'rr-014',
        name: 'Tandem Roller',
        slug: 'tandem-roller',
        partNumber: 'TR-001',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'Tandem vibratory roller for asphalt compaction applications.',
        images: ['/Images/keshaw enterprises/road roller/Tandem roller.png'],
        specifications: {
            'Type': 'Tandem Drum',
            'Application': 'Asphalt Compaction',
        },
        inStock: true,
        featured: true,
    },
    {
        id: 'rr-015',
        name: 'Vibration Switch',
        slug: 'vibration-switch',
        partNumber: 'VS-001',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'Electronic vibration control switch for road roller compaction.',
        images: ['/Images/keshaw enterprises/road roller/VIBRATION SWITCH.png'],
        specifications: {
            'Type': 'Toggle Switch',
            'Function': 'Vibration Control',
        },
        inStock: true,
        featured: false,
    },
    {
        id: 'rr-016',
        name: 'Water Filter',
        slug: 'water-filter-roller',
        partNumber: 'WF-RR-001',
        category: 'road-roller',
        categoryName: 'Road Roller',
        description: 'Water filtration system for road roller sprinkler systems.',
        images: ['/Images/keshaw enterprises/road roller/WATER FILTER.jpeg'],
        specifications: {
            'Type': 'Inline Filter',
            'Application': 'Sprinkler System',
        },
        inStock: true,
        featured: false,
    },
];

const getSourceProducts = (sourceProducts) => sourceProducts || baseProducts;

const normalizeCategoryName = (category, fallbackName) => {
    if (fallbackName) return fallbackName;
    return categoryMeta[category]?.name || category;
};

export const getAllProducts = (sourceProducts) => getSourceProducts(sourceProducts);

export const getProductById = (id, sourceProducts) =>
    getSourceProducts(sourceProducts).find((product) => product.id === id);

export const getProductBySlug = (slug, sourceProducts) =>
    getSourceProducts(sourceProducts).find((product) => product.slug === slug);

export const getProductsByCategory = (category, sourceProducts) =>
    getSourceProducts(sourceProducts).filter((product) => product.category === category);

export const getFeaturedProducts = (sourceProducts) =>
    getSourceProducts(sourceProducts).filter((product) => product.featured);

export const searchProducts = (query, sourceProducts) => {
    const searchTerm = (query || '').toLowerCase();
    if (!searchTerm.trim()) return getSourceProducts(sourceProducts);

    return getSourceProducts(sourceProducts).filter((product) =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.partNumber.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.categoryName.toLowerCase().includes(searchTerm)
    );
};

export const getCategories = (sourceProducts) => {
    const products = getSourceProducts(sourceProducts);
    const categoryMap = new Map();

    for (const product of products) {
        if (!categoryMap.has(product.category)) {
            categoryMap.set(product.category, {
                id: product.category,
                slug: product.category,
                name: normalizeCategoryName(product.category, product.categoryName),
                description:
                    categoryMeta[product.category]?.description ||
                    `${normalizeCategoryName(product.category, product.categoryName)} spare parts.`,
                image: categoryMeta[product.category]?.image || product.images?.[0] || '/icon.png',
                productCount: 0,
            });
        }

        const entry = categoryMap.get(product.category);
        entry.productCount += 1;
    }

    return Array.from(categoryMap.values()).sort((a, b) => a.name.localeCompare(b.name));
};

export const getRelatedProducts = (productId, limit = 4, sourceProducts) => {
    const products = getSourceProducts(sourceProducts);
    const product = getProductById(productId, products);
    if (!product) return [];

    return products
        .filter((item) => item.category === product.category && item.id !== productId)
        .slice(0, limit);
};

export default baseProducts;
