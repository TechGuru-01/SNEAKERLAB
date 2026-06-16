/**
 * Handles product search, tags, colorways and sizing queries filtering/sorting.
 */

export function filterAndSortProducts(products, filters, searchQuery) {
  return products.filter(product => {
    // Brand category selection
    if (filters.category !== "all" && product.category !== filters.category) {
      return false;
    }
    
    // Division/Gender selection
    if (filters.gender !== "all") {
      if (filters.gender === "kids") {
        if (product.gender !== "kids") {
          return false;
        }
      } else if (filters.gender === "men") {
        if (product.gender !== "men" && product.gender !== "unisex") {
          return false;
        }
      } else if (filters.gender === "women") {
        if (product.gender !== "women" && product.gender !== "unisex") {
          return false;
        }
      }
    }
    
    // US Sizing checklist
    if (filters.size !== null && !product.sizes.includes(filters.size)) {
      return false;
    }
    
    // Colorway swatch check
    if (filters.colorway !== null) {
      const queryLower = filters.colorway.toLowerCase();
      if (
        !product.colorsStr.toLowerCase().includes(queryLower) &&
        !product.name.toLowerCase().includes(queryLower)
      ) {
        return false;
      }
    }
    
    // Max pricing constraints
    if (product.price > filters.maxPrice) {
      return false;
    }
    
    // Global fuzzy textual search match
    if (searchQuery && searchQuery.trim() !== "") {
      const sLower = searchQuery.toLowerCase();
      return (
        product.name.toLowerCase().includes(sLower) ||
        product.series.toLowerCase().includes(sLower) ||
        product.colorsStr.toLowerCase().includes(sLower)
      );
    }
    return true;
  }).sort((a, b) => {
    if (filters.sortBy === "PRICE: LOW TO HIGH") {
      return a.price - b.price;
    }
    if (filters.sortBy === "PRICE: HIGH TO LOW") {
      return b.price - a.price;
    }
    if (filters.sortBy === "MOST POPULAR") {
      // Prioritize hot/limited status badges or cost weight
      const weightA = (a.status ? 1000 : 0) + a.price;
      const weightB = (b.status ? 1000 : 0) + b.price;
      return weightB - weightA;
    }
    // Default newest first (mocked with descending pricing)
    return b.price - a.price;
  });
}
