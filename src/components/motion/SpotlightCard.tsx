import { type HTMLAttributes, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

// Feeds pointer position to the `.spotlight` CSS (radial glow + border light).
const SpotlightCard = ({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) => {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div onPointerMove={onMove} className={cn("spotlight", className)} {...rest}>
      {children}
    </div>
  );
};

export default SpotlightCard;
