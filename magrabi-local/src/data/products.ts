import { cdn, productImage } from './assets';
import type { Category, Product } from './types';

/**
 * Mock catalogue. Names, brands, prices and image SKUs were taken from the live ae-en listing pages on 18 Dec 2026.
 * Attributes such as gender/shape/material/description are filled in for filtering and are partly inferred.
 */

const NARROW = { name: 'Narrow', size: '55mm and below' };
const STANDARD = { name: 'Standard', size: '51mm - 54mm' };
const WIDE = { name: 'Wide', size: '56mm and above' };

type Seed = [
  sku: string,
  modelId: string,
  brand: string,
  name: string,
  price: number,
  sale: number | null,
  colorName: string,
  swatch: string,
  gender: Product['gender'],
  shape: string,
  material: string,
  extra?: Partial<Product>,
];

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

let order = 0;
/** SKUs whose live gallery has only 3 shots (_3.jpg returns 404 on the CDN; checked 2026-12-21). */
const THREE_IMAGES = new Set(['21005002', '21005006', '23308036', '23308219', '23308068', '46855004', '54533001', '266131002', '185833001', '157738001', '157738006', '185835005', '106721003', '169323001', '66446004', '159979002', '96101044', '96102012', '123959003', '154210001', '158997001', '154688001', '154688002', '154690001', '154691001']);

function build(category: Category, s: Seed): Product {
  const [sku, modelId, brand, name, price, sale, colorName, swatch, gender, shape, material, extra = {}] = s;
  order += 1;
  const imgCount = category === 'contact-lenses' || category === 'accessories' ? 1 : THREE_IMAGES.has(sku) ? 3 : 4;
  return {
    sku,
    modelId,
    brand,
    brandSlug: slugify(brand),
    name,
    category,
    price,
    salePrice: sale ?? undefined,
    colorName,
    swatch,
    images: Array.from({ length: imgCount }, (_, i) => productImage(sku, i)),
    gender,
    shape,
    material,
    frameColor: colorName.split('/').pop()?.trim(),
    lensColor: colorName.split('/')[0]?.trim(),
    fits: category === 'sunglasses' || category === 'eyeglasses' ? [NARROW] : undefined,
    tryOn: category === 'sunglasses' || category === 'eyeglasses',
    description: `${brand} ${name} — ${material.toLowerCase()} ${shape.toLowerCase()} frame in ${colorName.toLowerCase()}. Designed for everyday wear with premium craftsmanship and 100% authentic MAGRABi warranty.`,
    popularity: 1000 - order * 7,
    createdAt: new Date(2026, 11, 1 - (order % 40)).toISOString(),
    ...extra,
  };
}

const sun: Seed[] = [
  ['21005002', '21005', 'Ray-Ban', 'Wayfarer Square Sunglasses', 792.75, 634.2, 'G 15 Green / Black', '#111', 'Unisex', 'Square', 'Acetate', { fits: [NARROW, STANDARD] }],
  ['21005006', '21005', 'Ray-Ban', 'Wayfarer Unisex Square Sunglasses', 792.75, 634.2, 'G 15 Green / Tortoise', '#6b4a2b', 'Unisex', 'Square', 'Acetate'],
  ['253659002', '253659', 'PRADA', 'Logo Signature Irregular Sunglasses', 1953, 1562.4, 'Light Brown / Tortoise', '#8a6a3b', 'Women', 'Irregular', 'Acetate', { badge: 'Bestseller' }],
  ['198731001', '198731', 'Ray-Ban', 'Bio-Based Unisex Pillow Sunglasses', 672, 537.6, 'Dark Grey / Black', '#222', 'Unisex', 'Pillow', 'Bio-Acetate', { badge: 'Bestseller' }],
  ['198731002', '198731', 'Ray-Ban', 'Bio-Based Unisex Pillow Sunglasses', 672, 537.6, 'Dark Brown / Shiny Opal Brown', '#5a3b22', 'Unisex', 'Pillow', 'Bio-Acetate'],
  ['199004001', '199004', 'MIU MIU', 'Vertical Logo Rimless Oval Sunglasses', 1995, 1596, 'Dark Brown / Gold', '#c9a24a', 'Women', 'Oval', 'Metal'],
  ['23308037', '23308', 'Ray-Ban', 'Pilot Classic Sunglasses', 792.75, 634.2, 'Crystal Green / Black', '#111', 'Unisex', 'Pilot', 'Metal', { badge: 'Bestseller' }],
  ['23308036', '23308', 'Ray-Ban', 'Pilot Classic Sunglasses', 792.75, 634.2, 'Crystal Green / Gold', '#c9a24a', 'Unisex', 'Pilot', 'Metal'],
  ['23308219', '23308', 'Ray-Ban', 'Unisex Pilot Sunglasses', 840, 672, 'Light Grey Gradient / Gunmetal', '#555', 'Unisex', 'Pilot', 'Metal', { badge: 'Bestseller' }],
  ['23308068', '23308', 'Ray-Ban', 'Pilot Gradient Sunglasses', 840, 672, 'Clear Gradient Brown / Gold', '#c9a24a', 'Unisex', 'Pilot', 'Metal', { badge: 'Bestseller' }],
  ['253673001', '253673', 'Ray-Ban', 'Zuri Unisex Pillow Sunglasses', 672, 537.6, 'Dark Grey / Havana', '#6b4a2b', 'Unisex', 'Pillow', 'Acetate'],
  ['46855004', '46855', 'Ray-Ban', 'Cats 5000 Pilot Sunglasses', 840, 672, 'Clear Gradient Brown / Light Havana', '#a0743f', 'Unisex', 'Pilot', 'Acetate', { badge: 'Bestseller' }],
  ['46855002', '46855', 'Ray-Ban', 'Cats 5000 Pilot Sunglasses', 840, 672, 'Grey Gradient / Black', '#111', 'Unisex', 'Pilot', 'Acetate', { badge: 'Bestseller' }],
  ['193730010', '193730', 'MIU MIU', 'Vertical Logo Oval Sunglasses', 1895.25, 1516.2, 'Dark Grey / Pale Gold', '#d6c08a', 'Women', 'Oval', 'Metal', { badge: 'New In' }],
  ['318041004', '318041', 'MIU MIU', 'Vertical Logo Oval Sunglasses', 1895.25, 1516.2, 'Pink / Honey Havana', '#b58450', 'Women', 'Oval', 'Acetate', { badge: 'New In' }],
  ['260006001', '260006', 'Ray-Ban', 'Logo Signature Rimless Oval Sunglasses', 1050, 840, 'Gradient Brown / Arista Gold', '#c9a24a', 'Unisex', 'Oval', 'Metal'],
  ['253670003', '253670', 'Ray-Ban', 'Kai Unisex Oval Sunglasses', 735, 588, 'Dark Grey / Gold', '#c9a24a', 'Unisex', 'Oval', 'Metal'],
  ['194872001', '194872', 'THIERRY LASRY', 'Pulpy Round Sunglasses', 2835, null, 'Gradient Brown / Green', '#4e6b3a', 'Women', 'Round', 'Acetate'],
  ['54533001', '54533', 'Maui Jim', 'Breakwall Unisex Rimless Rectangle Sunglasses', 1291.5, 1033.2, 'Neutral Grey / Black', '#111', 'Unisex', 'Rectangle', 'Metal'],
  ['111432010', '111432', 'Ray-Ban', 'Hexagonal Flat Lenses Sunglasses', 840, 672, 'Green / Gold', '#c9a24a', 'Unisex', 'Hexagonal', 'Metal'],
  ['266131002', '266131', 'GUCCI', 'Web Cat Eye Sunglasses', 1774.5, 1419.6, 'Solid Brown / Dark Havana', '#5a3b22', 'Women', 'Cat Eye', 'Acetate'],
  ['189880001', '189880', 'TIFFANY', 'Butterfly Sunglasses', 1974, null, 'Grey Gradient / Pale Gold', '#d6c08a', 'Women', 'Butterfly', 'Metal'],
  ['259904003', '259904', 'BURBERRY', 'Logo Signature Pilot Sunglasses', 1422.75, 995.92, 'Brown Gradient / Striped Beige', '#c8b18f', 'Men', 'Pilot', 'Metal'],
  ['185833001', '185833', 'Ray-Ban', 'Warren Unisex Rectangle Sunglasses', 740.25, 592.2, 'Dark Green / Black', '#111', 'Unisex', 'Rectangle', 'Acetate'],
  ['157738001', '157738', 'Ray-Ban', 'State Street Unisex Square Sunglasses', 840, 672, 'G 15 Green / Black', '#111', 'Unisex', 'Square', 'Acetate', { badge: 'Bestseller' }],
  ['157738006', '157738', 'Ray-Ban', 'State Street Unisex Square Sunglasses', 840, 672, 'Dark Grey / Havana', '#6b4a2b', 'Unisex', 'Square', 'Acetate'],
  ['185835005', '185835', 'Ray-Ban', 'Erik Unisex Square Sunglasses', 840, 672, 'Crystal Green / Black', '#111', 'Unisex', 'Square', 'Acetate'],
  ['106721003', '106721', 'Ray-Ban', 'Erika Classic Panthos Sunglasses', 861, 688.8, 'Brown / Tortoise', '#6b4a2b', 'Women', 'Panthos', 'Nylon'],
  ['129553001', '129553', 'OLIVER PEOPLES', 'Unisex Round Sunglasses', 1732.5, null, 'Blue / DM2', '#2c3e66', 'Unisex', 'Round', 'Acetate'],
  ['169323001', '169323', 'Ray-Ban', 'Unisex Panthos Sunglasses', 2084.25, 1667.4, 'Black / Silver', '#bbb', 'Unisex', 'Panthos', 'Titanium'],
  ['192504001', '192504', 'Emporio Armani', 'Logo Rectangle Sunglasses', 897.75, 628.42, 'Dark Grey / Shiny Black', '#111', 'Men', 'Rectangle', 'Acetate'],
  ['66446004', '66446', 'Oakley', 'Half Jacket 2.0 XL Rectangle Sunglasses', 929.25, null, 'Black Iridium / Polished Black', '#111', 'Men', 'Rectangle', 'O Matter'],
  ['186624001', '186624', 'Oakley', 'BXTR Unisex Half-Rim Mask Sunglasses', 840, null, 'Prizm Black / Matte Black', '#111', 'Unisex', 'Mask', 'O Matter'],
  ['186624002', '186624', 'Oakley', 'BXTR Unisex Half-Rim Mask Sunglasses', 840, 672, 'Prizm Ruby / Matte Grey', '#888', 'Unisex', 'Mask', 'O Matter'],
  ['159979002', '159979', 'Oakley', 'Clifden Round Sunglasses', 1286.25, null, 'Prizm Deep Water / Matte Black', '#111', 'Men', 'Round', 'Titanium'],
  ['317993002', '317993', 'DOLCE & GABBANA', 'DG Butterfly Sunglasses', 2236.5, null, 'Dark Grey / Gold', '#c9a24a', 'Women', 'Butterfly', 'Metal', { badge: 'New In' }],
  ['115131005', '115131', 'Ray-Ban Junior', 'Kids Panthos Sunglasses', 430.5, 344.4, 'Grey / Blue', '#3b5998', 'Kids', 'Panthos', 'Nylon'],
  ['96101038', '96101', 'Ray-Ban Junior', 'Kids New Wayfarer Square Sunglasses', 372.75, 298.2, 'Grey Gradient / Transparent Blue', '#5b8fd6', 'Kids', 'Square', 'Nylon'],
  ['96101044', '96101', 'Ray-Ban Junior', 'New Wayfarer Kids Square Sunglasses', 441, 352.8, 'Violet Gradient / Opal Purple', '#8a5db0', 'Kids', 'Square', 'Nylon'],
  ['96101042', '96101', 'Ray-Ban Junior', 'New Wayfarer Kids Square Sunglasses', 441, 352.8, 'Light Brown / Opal Red', '#b33a3a', 'Kids', 'Square', 'Nylon'],
  ['96102012', '96102', 'Ray-Ban Junior', 'Kids Mirror Aviator Sunglasses', 509.25, 356.48, 'Gradient Brown / Gold', '#c9a24a', 'Kids', 'Aviator', 'Metal'],
  ['192654001', '192654', 'Ray-Ban Junior', 'Logo Kids Square Sunglasses', 404.25, 323.4, 'Brown / Red', '#b33a3a', 'Kids', 'Square', 'Nylon'],
  ['160967003', '160967', 'Ray-Ban Junior', 'Kids Square Sunglasses', 404.25, 323.4, 'Dark Green / Black', '#111', 'Kids', 'Square', 'Nylon'],
];

const eye: Seed[] = [
  ['98000001', '98000', 'TIFFANY', 'Square Eyeglasses', 1291.5, null, 'Havana', '#6b4a2b', 'Women', 'Square', 'Acetate', { fits: [STANDARD] }],
  ['317403004', '317403', 'DOLCE & GABBANA', 'DG Logo Wide Rimless Irregular Eyeglasses', 2079, null, 'Polished Gold', '#c9a24a', 'Unisex', 'Irregular', 'Metal', { fits: [WIDE], badge: 'New In' }],
  ['188446001', '188446', 'Off-White', 'Style 66 Unisex Wide Rectangle Eyeglasses', 1575, null, 'Gold', '#c9a24a', 'Unisex', 'Rectangle', 'Metal', { fits: [WIDE] }],
  ['123959003', '123959', 'Silhouette', 'Half Rim Rectangle Eyeglasses', 1705, null, 'Silver', '#bbb', 'Men', 'Rectangle', 'Titanium', { fits: [STANDARD] }],
  ['154210001', '154210', 'JIMMY CHOO', 'Irregular Eyeglasses', 1296.75, 648.38, 'Black / Gold', '#111', 'Women', 'Irregular', 'Acetate', { fits: [STANDARD] }],
  ['158997001', '158997', "EYE'M", 'Rectangle Eyeglasses', 729.75, null, 'Black', '#111', 'Unisex', 'Rectangle', 'Acetate', { fits: [STANDARD] }],
  ['154688001', '154688', 'Mira Flex', 'Joy A3-5 Kids Rectangle Eyeglasses', 278.25, null, 'Blue', '#3b5998', 'Kids', 'Rectangle', 'Silicone', { fits: [NARROW] }],
  ['154688002', '154688', 'Mira Flex', 'Joy A3-5 Kids Rectangle Eyeglasses', 278.25, null, 'Pink', '#e48fb1', 'Kids', 'Rectangle', 'Silicone', { fits: [NARROW] }],
  ['154690001', '154690', 'Mira Flex', 'Kids Round Eyeglasses', 278.25, null, 'Red', '#b33a3a', 'Kids', 'Round', 'Silicone', { fits: [NARROW] }],
  ['154691001', '154691', 'Mira Flex', 'Kids Square Eyeglasses', 278.25, null, 'Green', '#4e6b3a', 'Kids', 'Square', 'Silicone', { fits: [NARROW] }],
];

const lensBase = (path: string) => [cdn(path)];
type LensSeed = [string, string, string, number, number | null, string, Product['lens'], string];
const contacts: LensSeed[] = [
  ['189978022', 'ACUVUE', 'OASYS MAX 1-Day Clear Contact Lenses - Pack of 30', 270, 202.5, 'p/prod/i/189978022/cl_product_image/en_US/magrabi_ecommerce/1899780_0.jpg', { packSizes: [30, 90], replacement: 'Daily', material: 'Silicone Hydrogel', lensesPerBox: 30 }, 'Clear'],
  ['198868006', 'ACUVUE', 'OASYS MAX 1-Day Clear Contact Lenses - Pack of 90', 690, 517.5, 'p/prod/i/198868006/cl_product_image/en_US/magrabi_ecommerce/1988680_0.jpg', { packSizes: [30, 90], replacement: 'Daily', material: 'Silicone Hydrogel', lensesPerBox: 90 }, 'Clear'],
  ['194587028', 'i-clinic', 'ADVANCED Clear Contact Lenses - Pack of 30', 260, 182, 'p/prod/i/194587028/cl_product_image/en_US/magrabi_ecommerce/1945870_0.jpg', { packSizes: [30], replacement: 'Daily', material: 'Hydrogel', lensesPerBox: 30 }, 'Clear'],
  ['122057005', 'ACUVUE', 'Oasys 1-Day with Hydraluxe Clear Contact Lenses - Pack of 30', 260, 195, 'p/prod/i/122057005/cl_product_image/en_US/magrabi_ecommerce/1220570_0.jpg', { packSizes: [30, 90], replacement: 'Daily', material: 'Silicone Hydrogel', lensesPerBox: 30 }, 'Clear'],
  ['59172029', 'DAILIES', 'Aquacomfort Plus 1-Day Clear Contact Lenses - Pack of 30', 175, 140, 'p/prod/i/59172029/cl_product_image/en_US/magrabi_ecommerce/591720_0.jpg', { packSizes: [30, 90], replacement: 'Daily', material: 'Nelfilcon A', lensesPerBox: 30 }, 'Clear'],
  ['59326032', 'ACUVUE', 'OASYS HYDRACLEAR PLUS Bi-Weekly Clear Contact Lenses - Pack of 6', 200, 150, 'p/prod/i/59326032/cl_product_image/en_US/magrabi_ecommerce/593260_0.jpg', { packSizes: [6], replacement: 'Bi-Weekly', material: 'Silicone Hydrogel', lensesPerBox: 6 }, 'Clear'],
  ['170127022', 'LEILA & LEILA', 'Monthly Color Contact Lenses', 155, 38.75, 'p/prod/i/leila_leila_monthly/base_product_image/en_US/magrabi_ecommerce/leila_leila_monthly_0.jpg', { packSizes: [2], replacement: 'Monthly', material: 'Hydrogel', lensesPerBox: 2 }, 'Color'],
  ['253979007', 'Bella', 'One-Day Color Contact Lenses', 110, 77, 'p/prod/i/bella_1day_daily/base_product_image/en_US/magrabi_ecommerce/bella_1day_daily_0.jpg', { packSizes: [10], replacement: 'Daily', material: 'Hydrogel', lensesPerBox: 10 }, 'Color'],
  ['186114001', 'Bella', 'DIAMOND Monthly Color Contact Lenses', 170, 119, 'p/prod/i/bella_diamond_monthly/base_product_image/en_US/magrabi_ecommerce/bella_diamond_monthly_0.jpg', { packSizes: [2], replacement: 'Monthly', material: 'Hydrogel', lensesPerBox: 2 }, 'Color'],
  ['157488013', 'Lensme', 'Monthly Color Contact Lenses', 80, null, 'p/prod/i/lensme_monthly/base_product_image/en_US/magrabi_ecommerce/lensme_monthly_0.jpg', { packSizes: [2], replacement: 'Monthly', material: 'Hydrogel', lensesPerBox: 2 }, 'Color'],
  ['193897001', 'Amara', 'Monthly Color Contact Lenses', 150, null, 'p/prod/i/amara_monthly/base_product_image/en_US/magrabi_ecommerce/amara_monthly_0.jpg', { packSizes: [2], replacement: 'Monthly', material: 'Hydrogel', lensesPerBox: 2 }, 'Color'],
  ['190246012', 'AFLE', '1-Day Color Contact Lenses', 29, null, 'p/prod/i/afle_daily/base_product_image/en_US/magrabi_ecommerce/afle_daily_0.jpg', { packSizes: [2], replacement: 'Daily', material: 'Hydrogel', lensesPerBox: 2 }, 'Color'],
];

const acc: [string, string, string, number, string, string][] = [
  ['176711', 'CLIC', 'Expandable Ready Readers', 451.5, 'p/prod/i/176711/product_image/en_US/magrabi_ecommerce/VisionXL_BR_0.jpg', 'Ready Readers'],
  ['151465', 'ThinOptics', 'Ready Readers with Universal Pod Case', 199.5, 'p/prod/i/151465/product_image/en_US/magrabi_ecommerce/UPB_B_0.jpg', 'Ready Readers'],
  ['151797', 'ThinOptics', 'Ready Readers with Keychain Case', 199.5, 'p/prod/i/151797/product_image/en_US/magrabi_ecommerce/KC_B_0.jpg', 'Ready Readers'],
  ['196688', 'Emmanuelle Khanh', 'Glasses Chain in Acrylic', 343, 'p/prod/i/196688/product_image/en_US/magrabi_ecommerce/196688_0.jpg', 'Chains'],
  ['196686', 'Emmanuelle Khanh', 'Summer Metal Glasses Chain', 343, 'p/prod/i/196686/product_image/en_US/magrabi_ecommerce/196686_0.jpg', 'Chains'],
  ['196684', 'Emmanuelle Khanh', 'La Créole Glasses Chain', 343, 'p/prod/i/196684/product_image/en_US/magrabi_ecommerce/196684_0.jpg', 'Chains'],
  ['196690', 'Emmanuelle Khanh', 'Donna Glasses Chain', 343, 'p/prod/i/196690/product_image/en_US/magrabi_ecommerce/196690_0.jpg', 'Chains'],
  ['196683', 'Emmanuelle Khanh', 'Gourmette Metal Glasses Chain', 343, 'p/prod/i/196683/product_image/en_US/magrabi_ecommerce/196683_0.jpg', 'Chains'],
];

export const PRODUCTS: Product[] = [
  ...sun.map((s) => build('sunglasses', s)),
  ...eye.map((s) => build('eyeglasses', s)),
  ...contacts.map(([sku, brand, name, price, sale, path, lens, kind]) => ({
    ...build('contact-lenses', [sku, sku.slice(0, -3), brand, name, price, sale, kind, '#9cc', 'Unisex', kind, lens!.material, { lens, tryOn: false, fits: undefined }]),
    images: lensBase(path),
    description: `${brand} ${name}. ${lens!.replacement} replacement ${lens!.material.toLowerCase()} lenses, ${lens!.lensesPerBox} lenses per box. Contact lenses are non-returnable and non-exchangeable.`,
  })),
  ...acc.map(([sku, brand, name, price, path, type]) => ({
    ...build('accessories', [sku, sku, brand, name, price, null, 'Black', '#111', 'Unisex', type, type, { tryOn: false, fits: undefined }]),
    images: [cdn(path)],
  })),
];

export const getProduct = (sku: string) => PRODUCTS.find((p) => p.sku === sku);
export const getVariants = (p: Product) => PRODUCTS.filter((x) => x.modelId === p.modelId && x.category === p.category);
export const byCategory = (c: Category) => PRODUCTS.filter((p) => p.category === c);
export const bySkus = (skus: string[]) => skus.map(getProduct).filter(Boolean) as Product[];

export const discountPct = (p: Product) => (p.salePrice ? ((p.price - p.salePrice) / p.price) * 100 : 0);
export const finalPrice = (p: Product) => p.salePrice ?? p.price;

export const HOME_RAILS = {
  specials: ['253659002', '198731001', '199004001', '23308037', '253673001', '46855004', '193730010', '260006001', '253670003', '46855002'],
  popular: ['318041004', '253659002', '111432010', '21005002', '194872001', '23308036', '54533001', '157738001', '198731002', '185833001'],
  golden: ['199004001', '193730010', '189880001', '260006001', '317993002', '23308068', '96102012', '111432010', '317403004', '188446001'],
  kids: ['96101038', '96101044', '96101042', '115131005', '96102012', '192654001', '160967003', '154688001', '154690001', '154691001'],
};

export const KIDS_GRID = ['192654001', '96101042', '160967003'];
