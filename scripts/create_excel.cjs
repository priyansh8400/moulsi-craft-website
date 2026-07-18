const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const jsonPath = path.resolve(__dirname, '../public/data/products.json');
const excelPath = path.resolve(__dirname, '../public/data/products.xlsx');

if (!fs.existsSync(jsonPath)) {
  console.error(`Source products.json not found at ${jsonPath}`);
  process.exit(1);
}

const products = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

// Map our JSON keys to the exact columns requested by the user
const excelData = products.map(p => ({
  'Product Name': p.productName,
  'Category': p.category,
  'Description': p.description,
  'Price': p.price,
  'Offer Price': p.offerPrice || '',
  'Stock': p.stock,
  'SKU': p.sku,
  'Material': p.material || '',
  'Colour': p.colour || '',
  'Size': p.size || '',
  'Handmade': p.handmade ? 'TRUE' : 'FALSE',
  'Customizable': p.customizable ? 'TRUE' : 'FALSE',
  'Care Instructions': p.careInstructions || '',
  'Delivery Time': p.deliveryTime || '',
  'Image Path': p.imagePath
}));

const worksheet = XLSX.utils.json_to_sheet(excelData);
const workbook = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(workbook, worksheet, 'Products');

// Write workbook to file
XLSX.writeFile(workbook, excelPath);
console.log(`Excel database successfully written to: ${excelPath}`);
