import type { Guide } from '../guide.models';
import { aboutPage } from './about';
import { kyivGuide } from './kyiv';
import { localGuides } from './local-guides';
import { toolGuides } from './online-tools';
import { servicesPage } from './services';
import { traditions } from './traditions';

export const guides: readonly Guide[] = [
  ...traditions,
  kyivGuide,
  aboutPage,
  servicesPage,
  ...toolGuides,
  ...localGuides,
];
