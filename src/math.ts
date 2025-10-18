type Rectangle = { width: number; height: number };
type Placement = { horizontal: number; vertical: number, total: number };

export function fitPanelsOnRoof(panel: Rectangle, roof: Rectangle) {
  const regular = startWithOriginalOrientation(panel, roof);
  const rotated = startWithRotatedOrientation(panel, roof);

  return regular.total > rotated.total ? regular : rotated;
}

function startWithOriginalOrientation(panel: Rectangle, roof: Rectangle) {
  const regularPlacement = tryOriginalOrientation(panel, roof);
  const rotatedPlacement =
    try90DegreesRotation(panel, {
      width: roof.width - regularPlacement.horizontal * panel.width,
      height: roof.height - regularPlacement.vertical * panel.height,
    });
  return {
    regularPlacement,
    rotatedPlacement,
    total: regularPlacement.total  + rotatedPlacement.total
  }
}

function startWithRotatedOrientation(panel: Rectangle, roof: Rectangle) {
  const rotatedPlacement = try90DegreesRotation(panel, roof);
  const regularPlacement = tryOriginalOrientation(panel, {
    width: roof.width - rotatedPlacement.horizontal * panel.height,
    height: roof.height - rotatedPlacement.vertical * panel.width
  })
    return {
    regularPlacement,
    rotatedPlacement,
    total: regularPlacement.total  + rotatedPlacement.total
  }
}

function tryOriginalOrientation(panel: Rectangle, roof: Rectangle): Placement {
  const horizontal = Math.floor(roof.width / panel.width);
  const vertical = Math.floor(roof.height / panel.height);
  return { horizontal, vertical, total: horizontal * vertical };
}

function try90DegreesRotation(panel: Rectangle, roof: Rectangle): Placement {
  const horizontal = Math.floor(roof.width / panel.height);
  const vertical = Math.floor(roof.height / panel.width);
  return { horizontal, vertical, total: horizontal * vertical};
}

// console.log(fitPanelsOnRoof({ width: 2, height: 2}, { width: 3, height: 5}))
