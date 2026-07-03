import React from 'react'

const App = () => {
  return (
     <div className="min-h-screen bg-white p-8">
      <div className="flex gap-4">

        {/* Sidebar */}
        <div className="hidden md:flex w-40 self-stretch bg-green-200 items-center justify-center text-3xl font-semibold rounded">
          Sidebar
        </div>

        {/* Right Section */}
        <div className="flex-1">

          {/* Header */}
          <div className="bg-green-200 h-14 rounded flex items-center justify-center text-3xl font-semibold mb-4">
            Header
          </div>

          {/* Top Boxes */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="bg-blue-200 h-20 rounded"></div>
            <div className="bg-blue-200 h-20 rounded"></div>
            <div className="bg-blue-200 h-20 rounded"></div>
            <div className="bg-blue-200 h-20 rounded"></div>
          </div>

          {/* Bottom Section */}
          <div className="border-[12px] border-slate-700 h-[420px] overflow-hidden">
            <div className="flex h-full flex-col md:flex-row items-stretch gap-0">

              {/* Orange Box */}
              <div className="flex-1 bg-orange-200"></div>

              {/* Vertical Divider */}
              <div className="hidden md:block w-[12px] self-stretch bg-slate-700"></div>

              {/* Horizontal Divider for Mobile */}
              <div className="h-[12px] bg-slate-700 md:hidden"></div>

              {/* Right Green Boxes */}
              <div className="w-full md:w-24 flex flex-row md:flex-col gap-0">
                <div className="flex-1 bg-green-200 h-24 md:h-auto"></div>
                <div className="w-[12px] md:w-auto md:h-[12px] bg-slate-700"></div>
                <div className="flex-1 bg-green-200 h-24 md:h-auto"></div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;
  
