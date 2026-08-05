import { forwardRef } from "react";
import { cn } from "../../lib/utils";

export const Textarea = forwardRef(({ className, label, id, ...props }, ref) => {
  const textId = id ?? props.name;
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={textId} className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={textId}
        className={cn(
          "flex min-h-[96px] w-full border border-input bg-card px-3.5 py-2.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50 resize-none",
          className,
        )}
        {...props}
      />
    </div>
  );
});
Textarea.displayName = "Textarea";
