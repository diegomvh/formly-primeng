import { ShowcaseGroup, ShowcasePage } from './example';
import { INPUTTEXT_PAGE } from './pages/inputtext';
import { INPUTNUMBER_PAGE } from './pages/inputnumber';
import { TEXTAREA_PAGE } from './pages/textarea';
import { INPUTMASK_PAGE } from './pages/inputmask';
import { INPUTOTP_PAGE } from './pages/inputotp';
import { PASSWORD_PAGE } from './pages/password';
import { EDITOR_PAGE } from './pages/editor';
import { SELECT_PAGE } from './pages/select';
import { MULTISELECT_PAGE } from './pages/multiselect';
import { LISTBOX_PAGE } from './pages/listbox';
import { AUTOCOMPLETE_PAGE } from './pages/autocomplete';
import { CASCADESELECT_PAGE } from './pages/cascadeselect';
import { TREESELECT_PAGE } from './pages/treeselect';
import { RADIOBUTTON_PAGE } from './pages/radiobutton';
import { CHECKBOX_PAGE } from './pages/checkbox';
import { SELECTBUTTON_PAGE } from './pages/selectbutton';
import { TOGGLEBUTTON_PAGE, TOGGLESWITCH_PAGE } from './pages/toggles';
import { DATEPICKER_PAGE } from './pages/datepicker';
import { COLORPICKER_PAGE } from './pages/colorpicker';
import { KNOB_PAGE, RATING_PAGE, SLIDER_PAGE } from './pages/range';
import {
  FLOATLABEL_PAGE,
  ICONFIELD_PAGE,
  IFTALABEL_PAGE,
  INPUTGROUP_PAGE,
  LABELS_PAGE,
  OBJECT_ARRAY_PAGE,
} from './pages/wrappers';
import { JSONSCHEMA_PAGE } from './pages/json-schema';
import { CUSTOM_PAGE } from './pages/custom';

export const SHOWCASE_PAGES: ShowcasePage[] = [
  INPUTTEXT_PAGE,
  INPUTNUMBER_PAGE,
  TEXTAREA_PAGE,
  INPUTMASK_PAGE,
  INPUTOTP_PAGE,
  PASSWORD_PAGE,
  EDITOR_PAGE,

  SELECT_PAGE,
  MULTISELECT_PAGE,
  LISTBOX_PAGE,
  AUTOCOMPLETE_PAGE,
  CASCADESELECT_PAGE,
  TREESELECT_PAGE,
  RADIOBUTTON_PAGE,
  CHECKBOX_PAGE,
  SELECTBUTTON_PAGE,
  TOGGLEBUTTON_PAGE,
  TOGGLESWITCH_PAGE,

  DATEPICKER_PAGE,
  COLORPICKER_PAGE,

  SLIDER_PAGE,
  RATING_PAGE,
  KNOB_PAGE,

  FLOATLABEL_PAGE,
  IFTALABEL_PAGE,
  ICONFIELD_PAGE,
  INPUTGROUP_PAGE,
  LABELS_PAGE,
  OBJECT_ARRAY_PAGE,

  JSONSCHEMA_PAGE,
  CUSTOM_PAGE,
];

/** Pages grouped for the side menu, keeping the registry order. */
export const SHOWCASE_MENU: { group: ShowcaseGroup; pages: ShowcasePage[] }[] = SHOWCASE_PAGES.reduce(
  (menu, page) => {
    const entry = menu.find((m) => m.group === page.group);
    entry ? entry.pages.push(page) : menu.push({ group: page.group, pages: [page] });
    return menu;
  },
  [] as { group: ShowcaseGroup; pages: ShowcasePage[] }[],
);
