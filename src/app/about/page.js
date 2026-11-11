export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      
      <h1 className="text-6xl md:text-9xl font-black tracking-tight border-y border-gray-800 py-12 mb-12 text-center">
        John Doe
      </h1>

      {/* [IMAGE PLACEHOLDER]: Профайлын үндсэн зургийг энд оруулна уу */}
      <div className="w-full aspect-video bg-gray-800 rounded-xl overflow-hidden mb-12">
        <img src="https://images.unsplash.com/photo-1623189839205-3c546d5ad8ed?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="John Doe" className="w-full h-full object-cover" />
      </div>

      <div className="space-y-8 text-gray-300 leading-relaxed">
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">About Me</h2>
          <p className="text-sm">
            As a passionate and experienced UI designer, I am dedicated to creating intuitive and engaging user experiences that meet the needs of my clients and their users. I have a strong understanding of design principles and a proficiency in design tools, and I am comfortable working with cross-functional teams to bring projects to fruition. I am confident in my ability to create designs that are both visually appealing and functional, and I am always looking for new challenges and opportunities to grow as a designer.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-3">Skills:</h2>
          <ul className="list-disc pl-5 text-sm space-y-2">
            <li>Extensive experience in UI design, with a strong portfolio of completed projects</li>
            <li>Proficiency in design tools such as Adobe Creative Suite and Sketch</li>
            <li>Excellent visual design skills, with a strong understanding of layout, color theory, and typography</li>
            <li>Ability to create wireframes and prototypes to communicate design concepts</li>
            <li>Strong communication and collaboration skills, with the ability to work effectively with cross-functional teams</li>
            <li>Experience conducting user research and gathering insight to inform design decisions</li>
            <li>Proficiency in HTML, CSS, and JavaScript</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-3">Experience:</h2>
          <ul className="list-disc pl-5 text-sm space-y-2">
            <li>5 years of experience as a UI designer, working on a variety of projects for clients in the tech and retail industries</li>
            <li>Led the design of a successful e-commerce website, resulting in a 20% increase in online sales</li>
            <li>Created wireframes and prototypes for a mobile banking app, leading to a 20% increase in user usage</li>
            <li>Conducted user research and usability testing to inform the redesign of a healthcare provider's website, resulting in a 15% increase in website traffic</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-3">Education:</h2>
          <ul className="list-disc pl-5 text-sm space-y-2">
            <li>Bachelor's degree in Graphic Design</li>
            <li>Certified User Experience Designer (CUED)</li>
          </ul>
        </div>
      </div>

    </div>
  );
}