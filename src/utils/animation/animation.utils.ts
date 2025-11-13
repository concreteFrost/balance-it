export function handleAnimate(
  pathRef: React.RefObject<SVGPathElement | null>,
  shapeRef: React.RefObject<SVGElement | null>,
  cb: Function
) {
  if (!pathRef.current || !shapeRef.current) return;
  const path = pathRef.current;
  const circle = shapeRef.current;
  const pathLength = path.getTotalLength();
  const duration = pathLength;

  let start: number | null = null;

  function animate(time: number) {
    if (!start) start = time;
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);

    const point = path.getPointAtLength(progress * pathLength);
    circle.setAttribute("cx", point.x.toString());
    circle.setAttribute("cy", point.y.toString());

    if (progress < 1) requestAnimationFrame(animate);

    if (progress === 1) {
      console.log("done");
      cb();
    }
  }

  requestAnimationFrame(animate);
}
