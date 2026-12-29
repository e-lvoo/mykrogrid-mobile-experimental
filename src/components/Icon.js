import React from 'react';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';

const paths = {
  dashboard: <><Rect x="3" y="3" width="8" height="8" rx="1.5" /><Rect x="14" y="3" width="7" height="5" rx="1.5" /><Rect x="14" y="11" width="7" height="10" rx="1.5" /><Rect x="3" y="14" width="8" height="7" rx="1.5" /></>,
  arrowRight: <><Path d="M5 12h14" /><Path d="m13 6 6 6-6 6" /></>,
  solarPanel: <><Path d="m4 8 2-5h12l2 5-2 11H6z" /><Path d="M4 8h16M7 13h10M10 3l-1 16m6-16 1 16M12 19v3M8 22h8" /><Path d="m12 1-2 4h3l-2 4" /></>,
  cloudSun: <><Circle cx="9" cy="10" r="3.5" /><Path d="M9 2v2M2 10h2m10-5 1.5-1.5M4 5 2.5 3.5" /><Path d="M7 19h11a3 3 0 0 0 .2-6A5 5 0 0 0 9 11.5 3.8 3.8 0 0 0 7 19Z" /></>,
  audit: <><Path d="M4 3h12l4 4v14H4z" /><Path d="M16 3v5h4M7 12h10M7 16h7" /></>,
  grid: <><Path d="M3 8.5 12 3l9 5.5" /><Path d="M5 8v13h14V8M9 21v-7h6v7" /></>,
  resources: <><Path d="M5 3h10l4 4v14H5z" /><Path d="M15 3v5h4M8 12h8M8 16h8" /></>,
  bell: <><Path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><Path d="M10 21h4" /></>,
  menu: <><Line x1="4" y1="6" x2="20" y2="6" /><Line x1="4" y1="12" x2="20" y2="12" /><Line x1="4" y1="18" x2="20" y2="18" /></>,
  phone: <><Path d="M7 3h3l2 5-2 2c1 2 2 3 4 4l2-2 5 2v3c0 2-2 4-4 4-7-1-13-7-14-14 0-2 2-4 4-4Z" /></>,
  mail: <><Rect x="3" y="5" width="18" height="14" rx="2" /><Path d="m4 7 8 6 8-6" /></>,
  power: <><Path d="M12 2v10" /><Path d="M6.1 5.5a8 8 0 1 0 11.8 0" /></>,
  sun: <><Circle cx="12" cy="12" r="4" /><Path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  battery: <><Rect x="3" y="7" width="17" height="10" rx="2" /><Path d="M22 10v4M7 10v4m4-4v4m4-4v4" /></>,
  shield: <><Path d="M12 3 20 6v5c0 5-3 8-8 10-5-2-8-5-8-10V6z" /><Path d="m8 12 3 3 5-6" /></>,
  alert: <><Circle cx="12" cy="12" r="9" /><Path d="M12 7v6M12 17h.01" /></>,
  cash: <><Circle cx="12" cy="12" r="9" /><Path d="M15.5 8.5c-.7-.7-1.7-1-3-1-1.8 0-3 .9-3 2.2 0 1.4 1.2 1.9 3 2.3s3 1 3 2.3-1.2 2.2-3 2.2c-1.3 0-2.3-.4-3-1.1M12.5 5.5v13" /></>,
  solar: <><Path d="M12 3 7 13h5l-1 8 6-11h-5l1-7Z" /></>,
  user: <><Circle cx="12" cy="8" r="3.5" /><Path d="M5 20c.7-3.2 3-5 7-5s6.3 1.8 7 5" /></>,
  logout: <><Path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9" /></>,
  plus: <><Line x1="12" y1="5" x2="12" y2="19" /><Line x1="5" y1="12" x2="19" y2="12" /></>,
  chevronUp: <Path d="m6 15 6-6 6 6" />,
  link: <><Path d="M10 13.5 14 10.5" /><Path d="M8.5 15H7a4 4 0 0 1 0-8h4" /><Path d="M15.5 9H17a4 4 0 0 1 0 8h-4" /></>,
  userPlus: <><Circle cx="9" cy="8" r="3.2" /><Path d="M3 20c.6-3.1 2.6-4.8 6-4.8 2 0 3.5.6 4.5 1.8M18 9v6M15 12h6" /></>,
  check: <Path d="m5 12 4 4L19 6" />,
  diesel: <><Path d="M4 20V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v15M3 20h15M7 7h7v5H7zM17 8h2l2 3v5h-3M7 16h5" /></>,
  search: <><Circle cx="10.5" cy="10.5" r="6.5" /><Line x1="16" y1="16" x2="21" y2="21" /></>,
  filter: <><Path d="M3 5h18l-7 8v6l-4 2v-8z" /></>,
  chevron: <Path d="m6 9 6 6 6-6" />,
  more: <><Circle cx="5" cy="12" r="1" /><Circle cx="12" cy="12" r="1" /><Circle cx="19" cy="12" r="1" /></>,
  location: <><Path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><Circle cx="12" cy="10" r="2.5" /></>,
  chart: <><Path d="M3 20V4M3 20h18" /><Path d="m6 15 4-4 3 2 6-7" /></>,
  send: <><Path d="m22 2-7 20-4-9-9-4 20-5Z" /><Path d="M22 2 11 13" /></>,
};

export default function Icon({ name, size = 22, color = '#0B1F3A', strokeWidth = 1.8 }) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">{paths[name] || paths.resources}</Svg>;
}
