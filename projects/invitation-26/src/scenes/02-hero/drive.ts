// The supplied plate is 941 × 610. Track the front tyre's patch on the drive.
// Negative distance is the approach. Zero is the approved parked frame.
export function driveRig(root: HTMLElement) {
  const car=root.querySelector<HTMLElement>('.ra-arrive')!
  const rims=Array.from(car.querySelectorAll<HTMLElement>('.ra-disc'))
  const sheen=car.querySelector<HTMLElement>('.ra-sheen')!
  const distancePerRadian = 107 * .49 / 941
  return (distance:number) => {
    const magnification=1 / (1 - .315*distance)
    const forward=distance*magnification
    const side=-100*forward
    const down=100*forward*(941/610)*(distance>=0?.304:.22)
    // Coordinates use the car wrapper, so a browser bar resize can't detach the shadow.
    car.style.transform='translate3d('+side+'%,'+down+'%,0) scale('+magnification+')'
    const spin='rotate('+(-distance/distancePerRadian)+'rad)'
    for(const rim of rims) rim.style.transform=spin
    sheen.style.transform='translateX('+((distance-.42)*340)+'%) skewX(-20deg)'
    sheen.style.opacity=String(.34*Math.min(1, Math.abs(distance)*5))
  }
}
