import cv2
import numpy as np

im = cv2.imread(r'e:\Rhodnet\DIGITAL_INVITATION\invitation 27\public\assets\blossom_test.png', cv2.IMREAD_UNCHANGED)
alpha = im[:, :, 3]
thresh = (alpha > 70).astype(np.uint8) * 255

contours, hierarchy = cv2.findContours(thresh, cv2.RETR_TREE, cv2.CHAIN_APPROX_TC89_KCOS)

print("Blossom contours:", len(contours))
h, w = thresh.shape
paths = []
for i, c in enumerate(contours):
    if cv2.contourArea(c) < 3:
        continue
    approx = cv2.approxPolyDP(c, 0.4, True)
    pts = approx.reshape(-1, 2)
    d = 'M ' + ' L '.join(f"{x},{y}" for x, y in pts) + ' Z'
    paths.append(d)

print(f"Blossom SVG viewBox='0 0 {w} {h}':")
for p in paths:
    print(f"  <path d='{p}' fill='#8E7847' />")
