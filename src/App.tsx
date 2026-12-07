import { BuilderPanel } from './components/BuilderPanel';
import { ReviewPanel } from './components/ReviewPanel';

function App() {
  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <div className="max-w-[1200px] mx-auto px-3 sm:px-5 py-5 sm:py-6 lg:py-8">
        <h1 className="text-[1.6rem] sm:text-[1.85rem] lg:text-[2rem] font-black text-center text-gray-900 mb-5 sm:mb-6 lg:mb-8 tracking-tight">
          Let's get started!
        </h1>

        <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 items-start">
          {/* Left: accordion builder */}
          <div className="flex-1 min-w-0 w-full">
            <BuilderPanel />
          </div>

          {/* Right: review panel — full-width on mobile/tablet, sticky sidebar on desktop */}
          <div className="w-full lg:w-[300px] xl:w-[330px] flex-shrink-0 lg:sticky lg:top-4">
            <ReviewPanel />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
