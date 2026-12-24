const palette = [
  { name: 'Ivory', hex: '#F7F3EB' },
  { name: 'Dawn Sky', hex: '#D8E5E9' },
  { name: 'Sage Olive', hex: '#66705F' },
  { name: 'Antique Gold', hex: '#8D724A' },
  { name: 'Cypress', hex: '#394337' },
];

export function DressCode() {
  return (
    <section className="relative w-full min-h-[100svh] px-4 sm:px-6 py-10 border-t border-[#ebdcc5]/40 text-center bg-[#f7f3eb] flex flex-col items-center justify-center">
      <div className="text-[9px] tracking-[0.28em] text-[#8d724a] font-semibold uppercase mb-2">
        ATTIRE &amp; DETAILS
      </div>
      <h3 className="font-['Ivory_Cormorant'] font-normal text-3xl text-[#394337] m-0 mb-3 leading-tight">
        Garden <em className="italic">Elegance</em>
      </h3>
      <p className="text-xs leading-relaxed text-[#66705f] max-w-xs mx-auto m-0">
        We invite you to dress in formal garden attire or black tie optional. Soft neutral tones and earthy hues are warmly welcomed.
      </p>

      <div className="flex justify-center gap-4 sm:gap-6 mt-6 mb-3 flex-wrap" aria-label="Wedding color palette">
        {palette.map((color, index) => (
          <div key={index} className="flex flex-col items-center gap-2">
            <div
              className="w-9 h-9 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-black/10 transition-transform duration-200 hover:scale-110"
              style={{ backgroundColor: color.hex }}
            />
            <span className="text-[9px] tracking-wider text-[#66705f]">
              {color.name}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-[#737c6d] max-w-xs mx-auto italic">
        *As the ceremony and gardens feature ancient cobblestones and grassy cloisters, block heels or flats are kindly suggested.
      </p>
    </section>
  );
}

export default DressCode;
