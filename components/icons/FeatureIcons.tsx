import * as React from 'react'
import {
  BarChart2,
  Bell,
  Columns,
  Flag,
  LayoutGrid,
  Users,
} from 'lucide-react'

export type FeatureIconName =
  | 'LayoutGrid'
  | 'Columns'
  | 'Bell'
  | 'Flag'
  | 'Users'
  | 'BarChart2'

const icons: Record<FeatureIconName, React.ComponentType<{ className?: string }>> = {
  LayoutGrid,
  Columns,
  Bell,
  Flag,
  Users,
  BarChart2,
}

export function FeatureIcon({
  name,
  className,
}: {
  name: FeatureIconName
  className?: string
}) {
  const Icon = icons[name]
  return <Icon className={className} />
}

