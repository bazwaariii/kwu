import React from "react";

const Explore = ({ products, openProduct, addToCart, filters, setFilters }) => {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 sm:mb-0">Jelajah Produk</h3>
        
        <div className="flex flex-wrap gap-3">
          <select 
            value={filters.category} 
            onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))} 
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="all">Semua Kategori</option>
            <option value="Makanan">Makanan</option>
            <option value="Kerajinan">Kerajinan</option>
            <option value="Minyak">Minyak</option>
          </select>
          
          <select className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
            <option>Urutkan</option>
            <option>Harga Tertinggi</option>
            <option>Harga Terendah</option>
            <option>Terbaru</option>
          </select>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-gray-600">Tidak ada produk yang sesuai dengan filter pencarian.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <div key={p.id} className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src={p.img} 
                  className="w-full h-full object-cover cursor-pointer" 
                  alt={p.name}
                  onClick={() => openProduct(p)}
                />
              </div>
              <div className="p-4">
                <h4 
                  className="font-bold text-gray-900 cursor-pointer hover:text-indigo-600 transition-colors" 
                  onClick={() => openProduct(p)}
                >
                  {p.name}
                </h4>
                <p className="text-sm text-gray-600 mt-1">{p.seller} • {p.location}</p>
                <div className="flex justify-between items-center mt-4">
                  <p className="font-semibold text-indigo-700">Rp {p.price.toLocaleString()}</p>
                  <button 
                    className="text-sm bg-indigo-600 text-white px-3 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center"
                    onClick={() => addToCart(p)}
                  >
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Tambah
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default Explore;