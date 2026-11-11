export default function NewsletterPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      
      {/* Newsletter Header Form Section */}
      <div className="flex flex-col items-center text-center py-12 mb-16">
        <span className="text-xs text-indigo-400 font-semibold mb-2">Newsletters</span>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Stories and interviews</h1>
        <p className="text-gray-400 text-sm mb-8 max-w-lg leading-relaxed">
          Subscribe to learn about new product features, the latest in technology, solutions, and updates.
        </p>
        
        {/* Figma шиг цэвэрхэн ууссан хэлбэртэй input болон subscribe товч */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md mb-3">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="w-full px-4 py-3 bg-transparent border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition" 
          />
          <button className="w-full sm:w-auto px-6 py-3 bg-[#6938EF] hover:bg-[#5825dc] text-white text-sm font-medium rounded-lg transition shrink-0">
            Subscribe
          </button>
        </div>
        <p className="text-xs text-gray-500">We care about your data in our <a href="#" className="underline hover:text-gray-400">privacy policy</a>.</p>
      </div>

      {/* Newsletter хуудасны доор байрлах 3 ширхэг Blog Posts хэсэг */}
      <section className="mb-20">
        <h2 className="text-xl font-bold mb-8">All blog posts</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex flex-col gap-3">
              <div className="w-full aspect-video bg-gray-800 rounded-lg overflow-hidden">
                {/* [IMAGE PLACEHOLDER]: Зургийг энд оруулна уу */}
                <img src="https://images.unsplash.com/photo-1621775532362-83a57a120aab?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Blog card" className="w-full h-full object-cover" />
              </div>
              <span className="text-xs text-indigo-400 font-semibold">Sunday, 1 Jan 2023</span>
              <h3 className="font-bold text-lg hover:underline cursor-pointer flex justify-between items-center">
                Bill Walsh leadership lessons <span>&nearr;</span>
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?
              </p>
              <div className="flex gap-2 mt-auto">
                <span className="px-2 py-0.5 bg-purple-950 text-purple-300 text-[10px] rounded-full">Leadership</span>
                <span className="px-2 py-0.5 bg-blue-950 text-blue-300 text-[10px] rounded-full">Management</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}