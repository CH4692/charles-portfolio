'use client';

import { ReactElement } from 'react';

export default function GetInTouchButton({
  name,
  icon,
  addClass,
}: {
  name: string;
  icon?: ReactElement;
  addClass?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}) {
  function onClickeHandler() {
    const navEl = document.getElementById('contact');
    navEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  return (
    <button
      onClick={onClickeHandler}
      className={`hover:border-primary cursor-pointer rounded-lg border border-white/30 px-5 py-2 font-medium text-white transition-colors ${addClass ?? ''}`}
    >
      {name}
      {icon}
    </button>
  );
}
