export const formatRupiah = (amount) => {
  return `Rp ${(amount || 0).toLocaleString("id-ID")}`;
};

export const getDiscountBadge = (price, oldPrice) => {
  if (!oldPrice || oldPrice <= price) return "";
  const discount = Math.round((1 - price / oldPrice) * 100);
  return discount > 0 ? `-${discount}%` : "";
};
