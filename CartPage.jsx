import React from "react";

const CartPage = ({ cart, removeFromCart, setRoute, checkout }) => {
  const total = cart.reduce((s, it) => s + it.price * it.qty, 0);
  
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h3 className="text-2xl font-semibold text-gray-800 mb-6">Keranjang Belanja</h3>
      
      {cart.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <p className="text-gray-600 mb-4">Keranjang belanja Anda kosong.</p>
          <button 
            onClick={() => setRoute('explore')} 
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Jelajahi Produk
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {cart.map((it) => (
            <div key={it.id} className="bg-white rounded-lg shadow-sm p-4 flex items-center justify-between">
              <div className="flex items-center">
                <img src={it.img} className="w-20 h-20 object-cover rounded" alt={it.name} />
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900">{it.name}</h4>
                  <p className="text-sm text-gray-600">{it.seller}</p>
                  <p className="text-sm mt-1">Jumlah: {it.qty}</p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="font-semibold text-indigo-700">Rp {(it.price * it.qty).toLocaleString()}</p>
                <button 
                  className="mt-3 px-3 py-1 text-red-600 hover:text-red-800 transition-colors flex items-center ml-auto"
                  onClick={() => removeFromCart(it.id)}
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Hapus
                </button>
              </div>
            </div>
          ))}

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-semibold text-gray-800">Ringkasan Belanja</h4>
              <span className="text-sm text-gray-600">{cart.length} produk</span>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">Rp {total.toLocaleString()}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Ongkos Kirim</span>
                <span className="font-medium text-green-600">Gratis</span>
              </div>
              
              <div className="flex justify-between pt-3 border-t">
                <span className="text-lg font-semibold text-gray-800">Total</span>
                <span className="text-lg font-bold text-indigo-700">Rp {total.toLocaleString()}</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                className="px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors font-medium"
                onClick={() => setRoute('explore')}
              >
                Lanjut Belanja
              </button>
              
              <button 
                className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center"
                onClick={checkout}
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Checkout Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default CartPage;