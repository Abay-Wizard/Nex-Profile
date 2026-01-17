const Hero = () => {
  return (
    <section className="w-full bg-gray-50 py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
            Welcome to <span className="text-purple-600">Nex-Profile</span>
          </h1>

          <p className="mt-4 text-gray-600 text-base sm:text-lg max-w-xl mx-auto md:mx-0">
            Nex-Profile is a simple and powerful platform where you can explore
            people profiles by their unique ID, name, and current student status, all in one place.
          </p>

          <a
            href="https://abaytessema.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 px-6 py-3 rounded-full bg-purple-600 text-white font-semibold hover:bg-purple-700 transition"
          >
            Visit Portfolio
          </a>
        </div>

        <div className="flex-1 flex justify-center">
          <div className="relative w-full max-w-sm">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsFejw1DJ5OdhL8Ydo6v-B6QtHYHbr2A-QTw&s"
              alt="Profile illustration"
              className="w-full rounded-2xl shadow-lg object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
