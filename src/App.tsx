import { BuilderPanel } from './components/BuilderPanel';
import { ReviewPanel } from './components/ReviewPanel';

function App() {
  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <div className="max-w-[1200px] mx-auto px-3 sm:px-5 py-2 sm:py-3 lg:py-4">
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
