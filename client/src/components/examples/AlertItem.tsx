import AlertItem from '../molecules/AlertItem'

export default function AlertItemExample() {
  return (
    <div className="space-y-1 p-4 max-w-sm">
      <AlertItem id="api-60560" title="API-60560" status="complete" />
      <AlertItem id="api-60565" title="API-60565" status="complete" />
      <AlertItem id="fmt-19707" title="FMT-19707" status="in-process" />
    </div>
  )
}
