export const colorSchemeKey = "theme";

/**
 * Runs before first paint (inlined in <body>) so a saved light/dark choice never flashes.
 * Without a saved choice the page follows the system setting.
 */
export const colorSchemeScript = `try{var t=localStorage.getItem("${colorSchemeKey}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
