import React from "react";

const NotFound = () => {
  return (
    <>
      <div className="mt-16 md:mt-24 border-b border-gray-100">
        <div className=" h-[60vh] flex justify-center items-center">
          <div>
            <div>
              <h2 className="text-center lg:text-9xl md:text-7xl text-5xl font-extrabold">
                4<span className="text-[#ff8a4c]">0</span>4
              </h2>
            </div>
            <div className="text-center mt-6">
              <p className="text-2xl font-medium mb-2">PAGE NOT FOUND</p>
              <p className="text-xs text-gray-600 mb-10">
                The page you are looking for might have been removed or is
                temporarily unavailable
              </p>
              <a href="/">
                <button
                  type="button"
                  title="Home"
                  className="bg-[#ff8a4c] hover:bg-[#db743c] transition-all text-white text-xs px-6 py-[14px] rounded-lg"
                >
                  Go Back Home
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
