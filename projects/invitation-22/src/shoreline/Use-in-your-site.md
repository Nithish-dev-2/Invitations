# Install the image opening

Copy this folder into src/ of the React/Vite project. Render ShorelineOpening with the site's existing onOpen callback. This replaces the earlier opening component and its animation timeline. Keep the rest of the invitation and its existing route or open-state handler.

The background, open hands, bodies, clasp and lettering are WebP images. scene.js draws the entrance directly on a canvas. The left and right figures share one coordinate system with the clasp. Each torso remains on screen, while the two small hand images fade into the clasp at contact. After contact both figures share a slow weight shift. A feathered strip of shoreline carries the water shimmer. Nine low-opacity points drift at the sides. The artwork supplies the approved lettering and the accessible button receives taps and keyboard activation.

The entrance plays once per mount and pauses when offscreen. With reduced motion the complete approved cover appears immediately. The preview’s Tap to Open button replays the demo; the React component calls onOpen instead.

To tune the approach change the 214 design-pixel distance in actor(). The three timings a, b and join control the arrivals and clasp. Keep their endpoints close together so the clasp stays aligned. The animation uses still-image figures; their legs remain in the photographed walking pose.
