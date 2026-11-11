import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      
      {/* Tom Garchig */}
      {/* Tom Garchig - Яг голдоо байрлана */}
<h1 className="text-6xl md:text-9xl font-black tracking-tight border-y border-gray-800 py-12 mb-16 text-center">
  THE BLOG
</h1>

      {/* Recent Blog Posts Section */}
      <section className="mb-16">
        <h2 className="text-xl font-bold mb-8">Recent blog posts</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          
          {/* Zuun taliin tom босоо пост */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="w-full aspect-video bg-gray-800 rounded-lg overflow-hidden">
              {/* [IMAGE PLACEHOLDER]: UX review зургийг энд оруулна */}
              <img src="https://images.unsplash.com/photo-1580687279640-6dcab74f99ec?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="UX review presentations" className="w-full h-full object-cover" />
            </div>
            <span className="text-xs text-indigo-400 font-semibold">Sunday, 1 Jan 2023</span>
            <h3 className="text-2xl font-bold hover:underline cursor-pointer">
              UX review presentations &nearr;
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              How do you create compelling presentations that wow your colleagues and impress your managers?
            </p>
            <div className="flex gap-2 mt-2">
              <span className="px-3 py-1 bg-pink-950 text-pink-300 text-xs rounded-full">Design</span>
              <span className="px-3 py-1 bg-purple-950 text-purple-300 text-xs rounded-full">Research</span>
              <span className="px-3 py-1 bg-rose-950 text-rose-300 text-xs rounded-full">Presentation</span>
            </div>
          </div>

          {/* Baruun taliin жижиг постовд */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <div className="w-full aspect-video bg-gray-800 rounded-lg overflow-hidden">
                {/* [IMAGE PLACEHOLDER]: Linear зургийг энд оруулна */}
                <img src="https://images.unsplash.com/photo-1622126128210-9eed44cfde29?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Migrating to Linear" className="w-full h-full object-cover" />
              </div>
              <span className="text-xs text-indigo-400 font-semibold">Sunday, 1 Jan 2023</span>
              <h4 className="font-bold hover:underline cursor-pointer">Migrating to Linear 101 &nearr;</h4>
              <p className="text-gray-400 text-xs">Linear helps streamline software projects, sprints, tasks, and bug tracking.</p>
              <div className="w-full aspect-video bg-gray-800 rounded-lg overflow-hidden">
                {/* [IMAGE PLACEHOLDER]: Linear зургийг энд оруулна */}
                <img src="https://images.unsplash.com/photo-1622126128210-9eed44cfde29?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Migrating to Linear" className="w-full h-full object-cover" />
              </div>
              <div className="flex gap-2">
                <span className="px-2 py-0.5 bg-sky-950 text-sky-300 text-[10px] rounded-full">Design</span>
                <span className="px-2 py-0.5 bg-blue-950 text-blue-300 text-[10px] rounded-full">Research</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs text-indigo-400 font-semibold">Sunday, 1 Jan 2023</span>
              <h4 className="font-bold hover:underline cursor-pointer">Building your API Stack &nearr;</h4>
              <p className="text-gray-400 text-xs">The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing...</p>
              <div className="flex gap-2">
                <span className="px-2 py-0.5 bg-teal-950 text-teal-300 text-[10px] rounded-full">Design</span>
                <span className="px-2 py-0.5 bg-indigo-950 text-indigo-300 text-[10px] rounded-full">Research</span>
              </div>
            </div>
          </div>
        </div>

        {/* ДУГУЙЛЖ ЗУРСЭН ХЭВТЭЭ ПОСТ (Climate Endgame / Grid system) */}
        <div className="flex flex-col md:flex-row gap-6 bg-transparent border border-transparent items-center mb-8">
          <div className="w-full md:w-1/2 aspect-video bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
            {/* [IMAGE PLACEHOLDER]: Climate Endgame хэвтээ зургийг энд оруулна */}
            <img src="https://images.unsplash.com/photo-1723404494706-453cedf43189?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Grid system" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col gap-2 w-full md:w-1/2">
            <span className="text-xs text-indigo-400 font-semibold">Sunday, 1 Jan 2023</span>
            <h3 className="text-xl font-bold hover:underline cursor-pointer flex justify-between items-center">
              Grid system for better Design User Interface <span>&nearr;</span>
            </h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points...
            </p>
            <div className="flex gap-2 mt-2">
              <span className="px-2 py-0.5 bg-pink-950 text-pink-300 text-[10px] rounded-full">Design</span>
              <span className="px-2 py-0.5 bg-purple-950 text-purple-300 text-[10px] rounded-full">Interface</span>
            </div>
          </div>
        </div>

      </section>

      {/* All Blog Posts Grid */}
      <section className="mb-20">
        <h2 className="text-xl font-bold mb-8">All blog posts</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="flex flex-col gap-3">
              <div className="w-full aspect-video bg-gray-800 rounded-lg overflow-hidden">
                {/* [IMAGE PLACEHOLDER]: Блог картны зургийг энд оруулна */}
                <img src="https://images.unsplash.com/photo-1569510968950-87d17be37521?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Blog card" className="w-full h-full object-cover" />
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

        {/* Pagination */}
        <div className="flex justify-between items-center border-t border-gray-800 mt-12 pt-6">
          <button className="text-sm font-semibold text-gray-400 hover:text-white">&larr; Previous</button>
          <div className="flex gap-2 text-sm font-semibold">
            <span className="px-3 py-1 bg-gray-800 rounded">1</span>
            <span className="px-3 py-1 hover:bg-gray-800 rounded cursor-pointer">2</span>
            <span className="px-3 py-1 hover:bg-gray-800 rounded cursor-pointer">3</span>
            <span className="px-3 py-1 text-gray-600">...</span>
            <span className="px-3 py-1 hover:bg-gray-800 rounded cursor-pointer">8</span>
            <span className="px-3 py-1 hover:bg-gray-800 rounded cursor-pointer">9</span>
            <span className="px-3 py-1 hover:bg-gray-800 rounded cursor-pointer">10</span>
          </div>
          <button className="text-sm font-semibold hover:text-white">Next &rarr;</button>
        </div>
      </section>

    </div>
  );
}