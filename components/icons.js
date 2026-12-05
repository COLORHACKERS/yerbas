export const Burger = ({ color = 'currentColor' }) => (
  <svg aria-hidden="true" width="40" height="22" viewBox="0 0 40 22" fill="none" stroke={color} strokeWidth="1.4"><path d="M0 1h40M0 11h40M0 21h40" /></svg>
);
export const Close = ({ color = 'currentColor', size = 22 }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2"><path d="M4 4l16 16M20 4L4 20" /></svg>
);
