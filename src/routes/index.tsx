import { createFileRoute } from '@tanstack/react-router'
import { greetUser } from '@/apis/add-task-api'
export const Route = createFileRoute('/')({
  

  component: Hello
}
)
function Hello(){
  return(
    <div>
      hello
    </div>
  )
}