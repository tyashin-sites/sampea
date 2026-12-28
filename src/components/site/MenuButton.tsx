'use client';

import { MENU_ID } from './menu-id';

/**
 * "Menu", on phones. Opens the one dialog the layout holds. Without JavaScript
 * it is a link to the same pages in the footer.
 */
export function MenuButton() {
  const look = 'py-3 text-[17px] leading-6';
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-controls={MENU_ID}
        className={`${look} [@media(scripting:none)]:hidden`}
        onClick={() => {
          const menu = document.getElementById(MENU_ID);
          if (!(menu instanceof HTMLDialogElement) || menu.open) return;
          menu.showModal();
          menu.querySelector<HTMLElement>('[data-close]')?.focus();
        }}
      >
        Menu
      </button>
      <a href="#footer-menu" className={`${look} hidden [@media(scripting:none)]:block`}>
        Menu
      </a>
    </>
  );
}
