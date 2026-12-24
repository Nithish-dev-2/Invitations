// Preview.html supplies the same local images inline when opened from disk.
// The Vite app serves its assets from public/ like the existing invitation.
export function media(url:string) {
  return (window as Window & {__weddingMedia?:Record<string,string>}).__weddingMedia?.[url] ?? url
}
