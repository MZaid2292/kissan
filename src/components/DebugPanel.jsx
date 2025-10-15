import React, { useState, useEffect } from 'react';
import { clearAllData, resetToDefaults, getStorageInfo } from '../utils/storage';

const DebugPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [storageInfo, setStorageInfo] = useState({});

  useEffect(() => {
    setStorageInfo(getStorageInfo());
  }, []);

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all data? This will remove all users and products.')) {
      clearAllData();
      setStorageInfo(getStorageInfo());
      alert('Data cleared! Refresh the page to see changes.');
    }
  };

  const handleResetToDefaults = () => {
    if (window.confirm('Are you sure you want to reset to defaults? This will clear all data and reload the page.')) {
      resetToDefaults();
    }
  };

  const handleRefreshInfo = () => {
    setStorageInfo(getStorageInfo());
  };

  if (process.env.NODE_ENV === 'production') {
    return null; // Don't show in production
  }

  return (
    <>
      {/* Debug Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700 transition duration-300 z-50"
        title="Debug Panel"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>

      {/* Debug Panel */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 bg-white border border-gray-300 rounded-lg shadow-xl p-4 w-80 z-50">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Debug Panel</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Storage Info */}
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Current Storage:</h4>
            <div className="bg-gray-50 p-3 rounded text-sm">
              <div>👥 Users: {storageInfo.users}</div>
              <div>🌾 Products: {storageInfo.products}</div>
              <div>🔑 Auth Token: {storageInfo.hasAuthToken ? 'Yes' : 'No'}</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <button
              onClick={handleRefreshInfo}
              className="w-full bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition duration-300"
            >
              🔄 Refresh Info
            </button>
            
            <button
              onClick={handleClearData}
              className="w-full bg-yellow-600 text-white px-3 py-2 rounded text-sm hover:bg-yellow-700 transition duration-300"
            >
              🗑️ Clear All Data
            </button>
            
            <button
              onClick={handleResetToDefaults}
              className="w-full bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 transition duration-300"
            >
              🔄 Reset to Defaults
            </button>
          </div>

          {/* Console Commands */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Console Commands:</h4>
            <div className="bg-gray-900 text-green-400 p-2 rounded text-xs font-mono">
              <div>clearMarketplaceData()</div>
              <div>resetMarketplace()</div>
              <div>getStorageInfo()</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DebugPanel;
