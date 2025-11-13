import StatusBadge from '../atoms/StatusBadge'

export default function StatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2 p-4">
      <StatusBadge status="complete" />
      <StatusBadge status="in-process" />
      <StatusBadge status="new" />
      <StatusBadge status="general" label="General" />
    </div>
  )
}
