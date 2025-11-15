const App = () => {
  return (
    <div className="min-h-screen bg-yellow flex items-center justify-center ">
      <div className="px-4 max-w-[350px]  border-2 rounded-2xl bg-white mx-4">
        <div className="p-4">
          <img src="/illustration-article.svg" alt="" className="object-cover mb-6 rounded size-"/>
          <p className="bg-yellow text-sm font-bold inline-block px-3 py-1 rounded mb-2">Learning</p>
          <p className="text-sm mb-4 font-semibold">Published 21 Dec 2023</p>
          <h1 className=" mb-4 text-xl font-bold hover:text-yellow transition duration-300 ease-in-out">HTML & CSS foundations</h1>
          <p className="text-sm text-gray-600 ">
            These languages are the backbone of every website, defining
            structure, content and presentation.
          </p>

          <div className="flex gap-4 flex-start items-center mt-4">
            <img src="/image-avatar.webp" alt="" className="size-10" />
            <p className="font-bold text-base">Karan Dangol</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
