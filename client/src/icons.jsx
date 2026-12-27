const icon = (path) =>
  function Icon() {
    return (
      <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {path}
      </svg>
    );
  };

export const CheckIcon = icon(<path d="M5 12.500l4.500 4.500L19 7.500" />);
export const CrossIcon = icon(<path d="M6.500 6.500l11 11m0-11l-11 11" />);
export const ArrowIcon = icon(<path d="M5 12h14m-6-6l6 6-6 6" />);
export const FlipIcon = icon(<path d="M4 9h13l-4-4M20 15H7l4 4" />);
export const CardsIcon = icon(<><rect x="4" y="8" width="13" height="12" rx="2.500" /><path d="M8 4h10a2.500 2.500 0 0 1 2.500 2.500V16" /></>);
export const ListIcon = icon(<path d="M4 6h16M4 12h16M4 18h10" />);
export const ChartIcon = icon(<path d="M5 20v-7M12 20V4M19 20v-11" />);
export const UserIcon = icon(<><circle cx="12" cy="8" r="4" /><path d="M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6" /></>);
