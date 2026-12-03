/**
 * MENU / CLOSE icon. Two lines of different lengths that even out on hover;
 * in the open state they cross into an X as the overlay opens.
 */
const MenuIcon = ({ open = false }: { open?: boolean }) => (
  <span aria-hidden="true" className={`menu-icon ${open ? "menu-icon--open" : ""}`}>
    <span className="menu-icon__line menu-icon__line--a" />
    <span className="menu-icon__line menu-icon__line--b" />
  </span>
);

export default MenuIcon;
