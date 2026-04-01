import React from 'react'

function Footer() {
  return (
    <footer className="w-full bg-black/50 backdrop-blur-md text-gray-400 p-10 mt-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-2 gap-8">
        
        <div>
          <h3 className="text-white text-xl font-bold mb-4">Cyber<span className="text-cyan-400">Store</span></h3>
          <p className="text-sm">نحن نوفر أفضل حلول الأمان الرقمي في صعيد مصر. حماية بيتك وشغلك هي مهمتنا.</p>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="text-white font-semibold mb-2">Links</h4>
          <a href="#" className="hover:text-cyan-400 transition">Products</a>
          <a href="#" className="hover:text-cyan-400 transition">Privacy Policy</a>
          <a href="#" className="hover:text-cyan-400 transition">Terms of Service</a>
        </div>

      </div>
      <div className="text-center mt-10 text-xs border-t border-white/5 pt-5">
        &copy; 2026 Cyber Store. All Rights Reserved.
      </div>
    </footer>
  )
}

export default Footer