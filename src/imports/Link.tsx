import svgPaths from "./svg-sx7500yn0m";

function MdiWhatsapp() {
  return (
    <div className="absolute contents inset-[8.33%_8.54%]" data-name="mdi:whatsapp">
      <div className="absolute inset-[8.33%_8.54%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
          <path d={svgPaths.p26509e00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[30px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <MdiWhatsapp />
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 size-[30px]" data-name="WhatsAppIcon">
      <Icon />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[24px] relative shrink-0 w-[87.425px]" data-name="Paragraph">
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[24px] left-0 not-italic text-[16px] text-nowrap text-white top-[0.8px] whitespace-pre">WhatsApp</p>
    </div>
  );
}

function PajamasArrowUp() {
  return (
    <div className="absolute contents inset-[6.25%_24.88%_6.25%_25.06%]" data-name="pajamas:arrow-up">
      <div className="absolute inset-[6.25%_24.88%_6.25%_25.06%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 19">
          <path clipRule="evenodd" d={svgPaths.p9a98300} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="h-[21px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <PajamasArrowUp />
    </div>
  );
}

function ArrowIcon() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-[21px]" data-name="ArrowIcon">
      <Icon1 />
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[10px] items-center px-[17px] py-[6px] relative w-full">
          <WhatsAppIcon />
          <Paragraph />
          <div className="flex items-center justify-center relative shrink-0 size-[21px]" style={{ "--transform-inner-width": "21", "--transform-inner-height": "21" } as React.CSSProperties}>
            <div className="flex-none rotate-[90deg]">
              <ArrowIcon />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[47px] relative rounded-[2.68435e+07px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[2.4px] border-solid border-white inset-0 pointer-events-none rounded-[2.68435e+07px]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col h-[47px] items-start p-[2.4px] relative w-full">
          <Container />
        </div>
      </div>
    </div>
  );
}

export default function Link() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="Link">
      <Container1 />
    </div>
  );
}