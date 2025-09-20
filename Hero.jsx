import React from "react";

const Hero = ({ setRoute }) => {
  return (
    <section className="bg-gradient-to-r from-indigo-50 to-purple-50 py-12 md:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4 md:mb-6">
              Beli produk lokal, bantu pelaku <span className="text-indigo-600">UMKM</span> di sekitarmu
            </h2>
            <p className="text-lg text-gray-600 mb-6 md:mb-8 max-w-2xl">
              LocalUMKM membantu UMKM kecil untuk menjual online tanpa biaya tinggi. 
              Temukan produk lokal berkualitas, promosikan toko, dan dapatkan mentor bisnis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setRoute("explore")} 
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors font-medium flex items-center justify-center"
              >
                Jelajah Produk
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button 
                onClick={() => setRoute("seller")} 
                className="px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors font-medium"
              >
                Jual di LocalUMKM
              </button>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="rounded-xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1522199710521-72d69614c702?w=900&q=60" 
                alt="Local products" 
                className="w-full h-64 md:h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;