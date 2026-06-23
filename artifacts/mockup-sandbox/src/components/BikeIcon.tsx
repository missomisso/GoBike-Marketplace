import React from 'react';

const modules = import.meta.glob('../assets/icons/*.svg', { query: '?raw', eager: true });

interface BikeIconProps {
  name: string;
  className?: string;
}

export function BikeIcon({ name, className }: BikeIconProps) {
  const key = `../assets/icons/${name}.svg`;
  const mod = modules[key] as { default: string } | undefined;
  if (!mod) return null;
  const svg = mod.default.replace('<svg ', '<svg style="width:100%;height:100%;" ');
  return (
    <span
      className={`inline-flex shrink-0 ${className ?? ''}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
