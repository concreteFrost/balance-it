import clsx from "clsx";

export const flowNavStyles = {
  default: {
    wrapper:
      "h-full bg-[var(--color-background)] border border-[var(--border-outline)] ",
    sectionContainer: "flex flex-col gap-2 p-3",
    sectionWithBorderContainer: function () {
      return clsx(this.sectionContainer, "border-b border-b-stone-200");
    },
    inputWrapper: "flex flex-row gap-2",
  },
};
