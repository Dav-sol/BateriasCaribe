import svgPaths from "./svg-z23x92zz4a";
import imgFrame9 from "figma:asset/7efae42c3ada3097c9dc146c8a6692eb194c3fe9.png";

function Frame() {
  return (
    <div className="bg-[#fac948] box-border content-stretch flex gap-[10px] h-[42px] items-center justify-center overflow-clip px-[15px] py-0 relative rounded-[40px] shrink-0 w-[189px]">
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[49px] not-italic relative shrink-0 text-[15px] text-neutral-950 text-nowrap whitespace-pre">Ver Catalogo Ahora</p>
    </div>
  );
}

function MdiWhatsapp() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="mdi:whatsapp">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="mdi:whatsapp">
          <path d={svgPaths.p62afb00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function PajamasArrowUp() {
  return (
    <div className="relative size-[21px]" data-name="pajamas:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
        <g id="pajamas:arrow-up">
          <path clipRule="evenodd" d={svgPaths.p15ffd00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="h-[47px] relative rounded-[40px] shrink-0">
      <div className="box-border content-stretch flex h-[47px] items-center overflow-clip px-[17px] py-0 relative rounded-[inherit]">
        <MdiWhatsapp />
        <p className="font-['Poppins:Bold',sans-serif] leading-[49px] not-italic relative shrink-0 text-[16px] text-white w-[108px]">WhatsApp</p>
        <div className="flex items-center justify-center relative shrink-0 size-[21px]" style={{ "--transform-inner-width": "21", "--transform-inner-height": "21" } as React.CSSProperties}>
          <div className="flex-none rotate-[90deg]">
            <PajamasArrowUp />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[3px] border-solid border-white inset-0 pointer-events-none rounded-[40px]" />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[13px] items-start left-[81px] top-[156px] w-[462px]">
      <p className="font-['Poppins:Bold',sans-serif] h-[34px] leading-[20px] not-italic relative shrink-0 text-[#f8c842] text-[51px] w-full">Potencia</p>
      <div className="font-['Poppins:SemiBold',sans-serif] leading-[49px] min-w-full not-italic relative shrink-0 text-[51px] text-white w-[min-content]">
        <p className="mb-0">Imparable</p>
        <p>para tu vehículo.</p>
      </div>
      <p className="font-['Poppins:Medium',sans-serif] font-['Poppins:SemiBold',sans-serif] h-[52px] leading-[25px] not-italic relative shrink-0 text-[0px] text-[17px] text-white w-[387px]">
        <span>{`Tu destino para baterias de `}</span>
        <span className="text-[red]">{`alto rendimiento `}</span>
        <span>{`con entrega e intalacion a domicilio. `}</span>
      </p>
      <Frame />
      <Frame1 />
    </div>
  );
}

export default function Frame3() {
  return (
    <div className="relative size-full">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgFrame9} />
      <Frame2 />
    </div>
  );
}