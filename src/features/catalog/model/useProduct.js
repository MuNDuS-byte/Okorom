import catalogProducts from './cardCatalogData';

export const useProduct = (slug) => {
  if (typeof slug !== 'string' || slug.length > 128) return undefined;
  // react-router уже декодирует параметр; сравниваем со slug как есть
  return catalogProducts.find((el) => el.slug === slug);
};
