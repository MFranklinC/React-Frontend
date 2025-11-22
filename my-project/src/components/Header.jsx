const Header = ({name, course}) => {
  return (
    <>
      <h1 className="text-4xl text-center bg-pink-500 p-5 shadow-3xl text-white hover:bg-black mb-8">{name}

      </h1>
      <h2 className="text-4xl text-center bg-pink-600 p-5 shadow-3xl text-white hover:bg-red-900 mb-8">{course}</h2>

    </>
  );
};

export default Header;
