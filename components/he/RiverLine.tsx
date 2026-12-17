// The Tuichi as a line: a real stretch of the river's course (OpenStreetMap,
// "Río Tuichi"), laid flat. It stands for the Amazon on this site in place of
// literal jungle imagery (owner, 2026-12-17). Never mirror it for RTL: geography
// does not flip. Decorative, so hidden from screen readers.
const D =
  "M4.0,12.6 Q13.4,18.7 20.0,14.2 Q26.6,9.8 29.3,15.7 Q32.0,21.6 35.5,19.8 Q39.0,18.0 45.4,20.5 Q51.9,23.0 64.5,13.7 Q77.0,4.4 84.6,11.3 Q92.2,18.2 101.1,15.7 Q110.0,13.2 116.1,19.0 Q122.2,24.8 131.9,18.6 Q141.6,12.4 143.3,18.8 Q145.1,25.3 158.6,30.5 Q172.0,35.7 176.4,44.0 Q180.7,52.4 179.9,55.3 Q179.0,58.1 182.6,61.6 Q186.2,65.1 195.4,70.0 Q204.7,74.9 222.6,79.5 Q240.4,84.0 255.5,76.7 Q270.6,69.3 278.7,49.7 Q286.8,30.0 311.0,39.3 Q335.1,48.5 346.9,35.5 Q358.8,22.5 363.8,23.4 Q368.9,24.4 374.2,19.1 Q379.6,13.8 384.1,15.4 Q388.6,17.0 384.5,25.1 Q380.4,33.1 387.0,32.9 Q393.6,32.7 397.7,28.1 Q401.9,23.4 402.6,16.8 Q403.3,10.2 407.0,7.4 Q410.7,4.6 418.4,4.8 Q426.2,5.1 448.2,17.5 Q470.2,29.9 486.9,31.0 Q503.6,32.1 511.5,29.6 Q519.5,27.2 530.6,19.3 Q541.7,11.4 560.8,13.6 Q579.9,15.9 587.2,23.5 Q594.5,31.2 604.1,23.6 Q613.6,16.1 624.7,14.4 Q635.9,12.7 641.9,19.5 Q648.0,26.2 652.4,26.6 Q656.9,27.0 662.6,31.8 Q668.3,36.5 695.2,20.2 Q722.1,4.0 739.0,8.3 L756.0,12.6";

export default function RiverLine({ className = "" }: { className?: string }) {
  return (
    <div data-river-line aria-hidden="true" className={`flex justify-center px-6 ${className}`}>
      <svg
        viewBox="0 0 760 88"
        fill="none"
        className="w-full max-w-2xl h-auto text-brand-gold [mask-image:linear-gradient(90deg,transparent,#000_18%,#000_82%,transparent)]"
      >
        <path d={D} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
