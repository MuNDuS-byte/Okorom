export const encodeSlug = (slug) => encodeURIComponent(String(slug));

export const decodeSlug = (slug) => {
  try {
    return decodeURIComponent(String(slug));
  } catch {
    return null;
  }
};

export const productPath = (slug) => `/catalog/${encodeSlug(slug)}`;
