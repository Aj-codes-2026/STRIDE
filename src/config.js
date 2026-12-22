export const MAX_PRODUCT_QUANTITY = 10;
export const TAX_RATE = 0.075;
export const DISCOUNT_RATE = 0.1;
export const PROMO_CODE = "SAVE10";
export const CONTACT = {
  phones: [
    { display: "0800 000 0000", href: "+2348000000000" },
    { display: "0900 000 0000", href: "+2349000000000" },
  ],
  email: "hello@stride-demo.com",
};

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/stridedemo",
  instagram: "https://www.instagram.com/stridedemo",
  x: "https://x.com/stridedemo",
  tiktok: "https://www.tiktok.com/@stridedemo",
};

export const getProductQuantityLimit = (product) =>
  product?.performanceAndPricing?.stockLeft ?? MAX_PRODUCT_QUANTITY;
