import React from "react";

const MentorPage = () => {
  const modules = [
    {
      title: "Sesi 1: Branding Produk",
      description: "Cara membuat kemasan menarik & deskripsi produk yang menjual.",
      icon: (
        <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    {
      title: "Sesi 2: Fotografi Produk",
      description: "Tips foto produk pakai smartphone untuk meningkatkan konversi.",
      icon: (
        <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      title: "Sesi 3: Pemasaran Digital",
      description: "Strategi promosi melalui media sosial dan platform digital.",
      icon: (
        <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    },
    {
      title: "Sesi 4: Manajemen Keuangan",
      description: "Cara mengelola keuangan UMKM dengan sederhana dan efektif.",
      icon: (
        <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold text-gray-900 mb-4">Mentor & Pelatihan untuk UMKM</h3>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Tingkatkan kemampuan bisnis Anda dengan modul pelatihan dari mentor berpengalaman di bidangnya.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {modules.map((module, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start mb-4">
              <div className="bg-indigo-100 p-3 rounded-full mr-4">
                {module.icon}
              </div>
              <div>
                <h4 className="font-bold text-lg text-gray-900">{module.title}</h4>
                <p className="text-gray-600 mt-1">{module.description}</p>
              </div>
            </div>
            <div className="flex justify-between items-center mt-6">
              <div className="flex items-center text-sm text-gray-500">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                45-60 menit
              </div>
              <button 
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
                onClick={() => alert(`Buka modul: ${module.title} (demo)`)}
              >
                Akses Modul
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-indigo-50 rounded-lg p-8 text-center">
        <h4 className="text-xl font-semibold text-gray-900 mb-4">Butuh Bantuan Langsung dari Mentor?</h4>
        <p className="text-gray-600 mb-6">
          Jadwalkan sesi konsultasi one-on-one dengan mentor kami yang berpengalaman.
        </p>
        <button 
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
          onClick={() => alert('Fitur konsultasi mentor (demo)')}
        >
          Jadwalkan Konsultasi
        </button>
      </div>
    </main>
  );
};

export default MentorPage;