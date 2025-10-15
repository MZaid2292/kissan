// Utility functions for localStorage management

export const clearAllData = () => {
  // Clear all marketplace data
  localStorage.removeItem('farmer-marketplace-users');
  localStorage.removeItem('farmer-marketplace-products');
  localStorage.removeItem('authToken');
  
  console.log('✅ All marketplace data cleared from localStorage');
};

export const resetToDefaults = () => {
  // Clear all data
  clearAllData();
  
  // Reload the page to reinitialize with default data
  window.location.reload();
};

export const getStorageInfo = () => {
  const users = JSON.parse(localStorage.getItem('farmer-marketplace-users') || '[]');
  const products = JSON.parse(localStorage.getItem('farmer-marketplace-products') || '[]');
  
  return {
    users: users.length,
    products: products.length,
    hasAuthToken: !!localStorage.getItem('authToken')
  };
};

// Add to window for easy access in console
if (typeof window !== 'undefined') {
  window.clearMarketplaceData = clearAllData;
  window.resetMarketplace = resetToDefaults;
  window.getStorageInfo = getStorageInfo;
}
