// Vite handles subpath hosting. The inline map is used only by the offline demo.
export function photo(path:string) {
  const url = import.meta.env.BASE_URL + path
  return (window as Window & {__driveMedia?:Record<string,string>}).__driveMedia?.[url] ?? url
}
export function loadPlate(name:string) {
  const img = new Image()
  img.decoding = 'async'
  img.src = photo('scenes/07-farewell/'+name+'.webp')
  return img.decode().then(()=>img)
}
export function ramp(a:number,b:number,v:number) {
  const u=Math.min(1,Math.max(0,(v-a)/(b-a)))
  return u*u*(3-2*u)
}
