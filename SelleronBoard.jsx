import React, { useState } from "react";

const SellerOnboard = ({ setRoute }) => {
  const [form, setForm] = useState({ name: "", shop: "", location: "", category: "" });
  
  function submit(e) {
    e.preventDefault();
    alert(`Terima kasih ${form.name}! Toko "${form.shop}" berhasil didaftarkan (demo).`);
    setRoute("home");
  }
  
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="bg-indigo-700 p-6 text-white">
          <h3 className="text-2xl font-bold">Daftar Jual di LocalUMKM</h3>
          <p className="mt-2 opacity-90">Bergabunglah dengan komunitas UMKM lokal dan kembangkan bisnis Anda</p>
        </div>
        
        <div className="p-6">
          <form onSubmit={submit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama Pemilik</label>
              <input 
                required 
                value={form.name} 
                onChange={(e) => setForm({ ...form, name: e.target.value })} 
                placeholder="Masukkan nama lengkap" 
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama Toko</label>
              <input 
                required 
                value={form.shop} 
                onChange={(e) => setForm({ ...form, shop: e.target.value })} 
                placeholder="Masukkan nama toko" 
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
              <input 
                required 
                value={form.location} 
                onChange={(e) => setForm({ ...form, location: e.target.value })} 
                placeholder="Kota tempat usaha" 
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kategori Produk</label>
              <select 
                required 
                value={form.category} 
                onChange={(e) => setForm({ ...form, category: e.target.value })} 
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">Pilih kategori</option>
                <option value="Makanan">Makanan & Minuman</option>
                <option value="Kerajinan">Kerajinan Tangan</option>
                <option value="Fashion">Fashion & Aksesoris</option>
                <option value="Kecantikan">Kecantikan & Perawatan</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>
            
            <div className="flex gap-3 pt-4">
              <button 
                type="submit" 
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
              >
                Daftar Sekarang
              </button>
              <button 
                type="button" 
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                onClick={() => setRoute('home')}
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-lg shadow-sm border border-indigo-100">
          <div className="bg-indigo-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h4 className="font-semibold text-gray-800 mb-2">Biaya Komisi Rendah</h4>
          <p className="text-sm text-gray-600">Hanya 5% dari setiap penjualan, lebih rendah dari platform lainnya.</p>
        </div>
        
        <div className="bg-white p-5 rounded-lg shadow-sm border border-indigo-100">
          <div className="bg-indigo-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h4 className="font-semibold text-gray-800 mb-2">Materi Branding & Pemasaran</h4>
          <p className="text-sm text-gray-600">Akses ke modul pelatihan dan konsultasi dengan mentor berpengalaman.</p>
        </div>
        
        <div className="bg-white p-5 rounded-lg shadow-sm border border-indigo-100">
          <div className="bg-indigo-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h4 className="font-semibold text-gray-800 mb-2">Promosi Lokal</h4>
          <p className="text-sm text-gray-600">Fitur promosi berdasarkan lokasi untuk menjangkau pembeli di sekitar.</p>
        </div>
      </div>
    </main>
  );
};

export default SellerOnboard;