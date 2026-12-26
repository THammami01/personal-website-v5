/**
 * Runs before first paint. The theme follows the system unless the person picked
 * one with the toggle; that choice is kept in localStorage (no cookie, nothing
 * leaves the browser). Also marks that JavaScript runs, which shows the toggle.
 */
const script = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')d.dataset.theme=t}catch(e){}d.dataset.js=''})()`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
