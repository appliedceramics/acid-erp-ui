import TaskCard from '../molecules/TaskCard'

export default function TaskCardExample() {
  return (
    <div className="flex gap-4 p-4">
      <TaskCard 
        title="Testing Tasks"
        taskId="06-02-2025"
        status="complete"
        category="Quality Control"
        dueDate="06-02-2025"
        onViewClick={() => console.log('View task clicked')}
      />
      <TaskCard 
        title="Vendor phone contact and take care of item"
        taskId="06-06-2025"
        status="in-process"
        category="Production"
        dueDate="06-06-2025"
        onViewClick={() => console.log('View task clicked')}
      />
      <TaskCard 
        title="Planor display"
        taskId="20-03-2025"
        status="new"
        category="Equipment"
        onViewClick={() => console.log('View task clicked')}
      />
    </div>
  )
}
