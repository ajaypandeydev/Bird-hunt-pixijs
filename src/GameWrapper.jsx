import BirdShooting from "./components/BirdShooting";
import Marquee from "./components/Marquee"; 

const GameWrapper = () => {
  return (
    <div className="relative w-full h-screen flex items-center justify-center bg-[#080e37]">
      {/* Animated background marquee */}
      <div className="absolute inset-0 opacity-50 blur-sm z-0">
        <Marquee />
      </div>

      {/* Game on top */}
      <div className="relative z-10 w-full h-full">
        <BirdShooting />
      </div>
    </div>
  );
};

export default GameWrapper;
