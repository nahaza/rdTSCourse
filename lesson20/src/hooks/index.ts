import { browserHook } from './browser.hook.ts';
import { pageHook } from './page.hook.ts';
import { browserContextHook } from './context.hook.ts';

browserHook();
browserContextHook();
pageHook();
