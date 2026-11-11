export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      
      {/* Том гарчиг */}
      <h1 className="text-6xl md:text-9xl font-black tracking-tight border-y border-gray-800 py-12 mb-16 text-center">
  PROJECT
</h1>

      {/* Жижиг дэд гарчиг */}
      <h2 className="text-xl font-bold mb-8 text-gray-200">List Project</h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
        
        {/* 1-р төсөл (Баруун зүүн 2 баганы зүүн тал) */}
        <div className="flex flex-col gap-4">
          <div className="w-full aspect-video bg-gray-800 rounded-lg overflow-hidden">
            {/* [IMAGE PLACEHOLDER]: 1-р төслийн зураг */}
            <img src="https://images.unsplash.com/photo-1666242634613-d541b5fb4943?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Hotel Management" className="w-full h-full object-cover" />
          </div>
          <h3 className="text-xl font-bold flex justify-between items-center hover:underline cursor-pointer">
            User Experience Design Dashboard Hotel Management <span>&nearr;</span>
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            In the context of user experience (UX) design, a hotel management dashboard should be designed with the needs and goals of the hotel staff in mind. This means creating a clear and intuitive interface that allows staff to easily access and use the various tools and features of the dashboard.
          </p>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-pink-950 text-pink-300 text-xs rounded-full">Design</span>
            <span className="px-3 py-1 bg-purple-950 text-purple-300 text-xs rounded-full">Research</span>
            <span className="px-3 py-1 bg-rose-950 text-rose-300 text-xs rounded-full">Presentation</span>
          </div>
        </div>

        {/* 2-р төсөл (Баруун зүүн 2 баганы баруун тал) */}
        <div className="flex flex-col gap-4">
          <div className="w-full aspect-video bg-gray-800 rounded-lg overflow-hidden">
            {/* [IMAGE PLACEHOLDER]: 2-р төслийн зураг */}
            <img src="https://images.unsplash.com/photo-1647054336558-d65a5780f3a2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Policy Making" className="w-full h-full object-cover" />
          </div>
          <h3 className="text-xl font-bold flex justify-between items-center hover:underline cursor-pointer">
            Bring of User Experience Design to Policy Making, How to Impact Society <span>&nearr;</span>
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            User experience (UX) design is a discipline that focuses on creating products and services that are easy to use, efficient, and enjoyable for users. In the context of policy making, UX design can be used to create policies that are effective.
          </p>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-blue-950 text-blue-300 text-xs rounded-full">Research</span>
            <span className="px-3 py-1 bg-indigo-950 text-indigo-300 text-xs rounded-full">Presentation</span>
          </div>
        </div>

        {/* 3-р төсөл (ГОЛДОО БАЙГАА БҮТЭН ӨРГӨНТЭЙ УРТ ТӨСӨЛ - col-span-2) */}
        <div className="md:col-span-2 flex flex-col gap-4 my-4">
          <div className="w-full aspect-[21/9] bg-gray-800 rounded-lg overflow-hidden">
            {/* [IMAGE PLACEHOLDER]: Голын урт зургийг энд оруулна */}
            <img src="https://images.unsplash.com/photo-1532152671915-9a96f1a1c125?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Bringing Design Process to Teams" className="w-full h-full object-cover" />
          </div>
          <h3 className="text-2xl font-bold flex justify-between items-center hover:underline cursor-pointer">
            UX review presentations | Bringing Design Process to Teams, How to Solve User Problems with Data & Inclusive Collaboration Designons <span>&nearr;</span>
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            There are many different design processes that can be followed when creating a hotel management dashboard. Here are some tips for bringing a design process to teams and using data and inclusive collaboration to solve user problems.
          </p>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-pink-950 text-pink-300 text-xs rounded-full">Design</span>
            <span className="px-3 py-1 bg-purple-950 text-purple-300 text-xs rounded-full">Research</span>
            <span className="px-3 py-1 bg-rose-950 text-rose-300 text-xs rounded-full">Presentation</span>
            <span className="px-3 py-1 bg-sky-950 text-sky-300 text-xs rounded-full">Collaboration</span>
          </div>
        </div>

        {/* 4-р төсөл (Доод талын зүүн багана) */}
        <div className="flex flex-col gap-4">
          <div className="w-full aspect-video bg-gray-800 rounded-lg overflow-hidden">
            {/* [IMAGE PLACEHOLDER]: 4-р төслийн зураг */}
            <img src="https://images.unsplash.com/photo-1622126128210-9eed44cfde29?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Icon Package" className="w-full h-full object-cover" />
          </div>
          <h3 className="text-xl font-bold flex justify-between items-center hover:underline cursor-pointer">
            Icon Package of Slin Icon <span>&nearr;</span>
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            An icon package is a collection of icons that can be used in various design projects, such as website design, app development, and graphic design.
          </p>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-teal-950 text-teal-300 text-xs rounded-full">Design</span>
            <span className="px-3 py-1 bg-emerald-950 text-emerald-300 text-xs rounded-full">Branding</span>
            <span className="px-3 py-1 bg-cyan-950 text-cyan-300 text-xs rounded-full">Identity</span>
          </div>
        </div>

        {/* 5-р төсөл (Доод талын баруун багана) */}
        <div className="flex flex-col gap-4">
          <div className="w-full aspect-video bg-gray-800 rounded-lg overflow-hidden">
            {/* [IMAGE PLACEHOLDER]: 5-р төслийн зураг */}
            <img src="https://plus.unsplash.com/premium_photo-1698117059857-afdb96271acc?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="UX Review" className="w-full h-full object-cover" />
          </div>
          <h3 className="text-xl font-bold flex justify-between items-center hover:underline cursor-pointer">
            UX review presentations <span>&nearr;</span>
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            How do you create compelling presentations that wow your colleagues and impress your managers?
          </p>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-pink-950 text-pink-300 text-xs rounded-full">Design</span>
            <span className="px-3 py-1 bg-purple-950 text-purple-300 text-xs rounded-full">Research</span>
            <span className="px-3 py-1 bg-rose-950 text-rose-300 text-xs rounded-full">Presentation</span>
          </div>
        </div>

      </div>

    </div>
  );
}