// A project page's script: the template first, then the component that renders it.
// (Until the component is defined each set shows its first photo only, as it will after: the page is
// laid out as it will be, and nothing moves when the script arrives. components/project-slides.css)
import { setup } from './template-env.js';

await setup(['components/project-slides.html']);
await import('../components/project-slides.js');
