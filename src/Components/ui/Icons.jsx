import * as RemixIcons from "@remixicon/react";

export default function Icon({ name, className = "" }) {
  const IconComponent = RemixIcons[name];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  return <IconComponent  className={className} />;
}
