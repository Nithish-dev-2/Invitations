FOUR ENVELOPE FLAP ASSETS

Each file is a true RGBA PNG (941 x 1672 px) with transparent pixels outside its original fold. Each flap contains the exact original pixel colors and textures from the supplied picture. Place all four at exactly the same size and position to reconstruct the closed envelope with no seam or crop.

Layers:
  01-top-flap.png
  02-left-flap.png
  03-right-flap.png
  04-bottom-flap.png

Suggested CSS stacking order when closed: bottom z-index: 1; left and right z-index: 2; top z-index: 3. Use position:absolute; inset:0; width:100%; height:100%; object-fit:fill; for each image in an aspect-ratio 941/1672 container.

Suggested animation anchors:
  top: transform-origin: 50% 0%; rotateX(-180deg)
  left: transform-origin: 0% 50%; rotateY(-180deg)
  right: transform-origin: 100% 50%; rotateY(180deg)
  bottom: transform-origin: 50% 100%; rotateX(180deg)

Use perspective on the wrapper, preserve-3d on animated wrappers as appropriate, and place your invitation content behind the flaps. The source contains photographic fold shading already baked in, and 2D layer extraction cannot recreate unseen reverse sides.

Original image dimensions: 941 x 1672 pixels.
