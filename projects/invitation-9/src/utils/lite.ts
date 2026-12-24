// True on built-in/vendor mobile browsers and weak phones (class set by the script in index.html).
export const IS_LITE =
  typeof document !== 'undefined' && document.documentElement.classList.contains('lite');
