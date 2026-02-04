import { useStore } from "../app/store";
import { PRESETS } from "../app/presets";
import type { Mode } from "../app/store";

function Slider(props: {
  label: string; value: number; min: number; max: number; step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs opacity-80">
        <span>{props.label}</span>
        <span className="font-mono">{props.value}</span>
      </div>
      <input
        type="range"
        min={props.min}
        max={props.max}
        step={props.step ?? 0.01}
        value={props.value}
        onChange={(e) => props.onChange(Number(e.target.value))}
        className="w-full"
      />
    </div>
  );
}

export function ControlPanel() {
  const { p, set, reset } = useStore();

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold">ATDS</div>
        <button className="text-xs px-2 py-1 rounded bg-white/10 hover:bg-white/15" onClick={reset}>
          Reset
        </button>
      </div>

      <div className="space-y-2">
        <div className="text-xs opacity-70">Presets</div>
        <div className="grid grid-cols-1 gap-2">
          {Object.keys(PRESETS).map((k) => (
            <button
              key={k}
              className="text-left text-xs px-2 py-2 rounded bg-white/10 hover:bg-white/15"
              onClick={() => set(PRESETS[k])}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs opacity-70">Mode</div>
        <div className="flex gap-2">
          <button className={`text-xs px-2 py-1 rounded ${p.mode === "diurnal" ? "bg-white/20" : "bg-white/10"}`} onClick={() => set({ mode: "diurnal" as Mode })}>
            Diurnal
          </button>
          <button className={`text-xs px-2 py-1 rounded ${p.mode === "seasonal" ? "bg-white/20" : "bg-white/10"}`} onClick={() => set({ mode: "seasonal" as Mode })}>
            Seasonal
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs opacity-70">Spin</div>
        <div className="flex gap-2">
          <button className={`text-xs px-2 py-1 rounded ${p.prograde ? "bg-white/20" : "bg-white/10"}`} onClick={() => set({ prograde: true })}>Prograde</button>
          <button className={`text-xs px-2 py-1 rounded ${!p.prograde ? "bg-white/20" : "bg-white/10"}`} onClick={() => set({ prograde: false })}>Retrograde</button>
        </div>
      </div>

      <Slider label="Obliquity (deg)" value={p.obliquityDeg} min={0} max={180} step={1} onChange={(v) => set({ obliquityDeg: v })} />
      <Slider label="Rotation period (h)" value={p.Prot_h} min={0.5} max={50} step={0.1} onChange={(v) => set({ Prot_h: v })} />
      <Slider label="Diameter D (m)" value={p.D_m} min={50} max={5000} step={10} onChange={(v) => set({ D_m: v })} />
      <Slider label="Thermal θ (toy)" value={p.theta} min={0} max={5} step={0.05} onChange={(v) => set({ theta: v })} />
      <Slider label="Bond albedo A" value={p.A} min={0} max={0.6} step={0.01} onChange={(v) => set({ A: v })} />
      <Slider label="Emissivity ε" value={p.eps} min={0.5} max={1.0} step={0.01} onChange={(v) => set({ eps: v })} />
      <Slider label="YORP C (-1..1)" value={p.yorpC} min={-1} max={1} step={0.01} onChange={(v) => set({ yorpC: v })} />

      <div className="flex items-center gap-2 text-xs">
        <input type="checkbox" checked={p.yorpOn} onChange={(e) => set({ yorpOn: e.target.checked })} />
        <span>Enable YORP</span>
      </div>

      <div className="flex items-center gap-2 text-xs">
        <input type="checkbox" checked={p.showVectors} onChange={(e) => set({ showVectors: e.target.checked })} />
        <span>Show vectors</span>
      </div>

      <div className="space-y-2">
        <div className="text-xs opacity-70">Sim</div>
        <Slider label="Speed" value={p.speed} min={0.1} max={10} step={0.1} onChange={(v) => set({ speed: v })} />
        <button
          className="text-xs px-2 py-2 rounded bg-white/10 hover:bg-white/15 w-full"
          onClick={() => set({ paused: !p.paused })}
        >
          {p.paused ? "Resume" : "Pause"}
        </button>
      </div>
    </div>
  );
}
