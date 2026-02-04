import { World } from "./scene/World";
import { ControlPanel } from "./ui/ControlPanel";
import { Readouts } from "./ui/Readouts";

export default function App() {
  return (
    <div className="h-screen w-screen grid grid-cols-1 md:grid-cols-[1fr_360px]">
      <div className="relative h-full">
        <World />
        <div className="absolute left-4 top-4 bg-black/40 backdrop-blur rounded p-3 text-white">
          <Readouts />
        </div>
      </div>

      <aside className="h-full bg-[#0b0d14] text-white border-l border-white/10 overflow-y-auto">
        <ControlPanel />
      </aside>
    </div>
  );
}
