"use client";
import About from '../about/page';
import Header from '../header/page';
const Home: React.FC = () => {

  return (
    <>
      <div className="flex h-full w-full items-center flex-col
        justify-between gap-20
      bg-opacity-90 shadow-lg' : 'bg-transparent'">
        <Header />
        <About />
      </div>
    </>
  );
};

export default Home;
