import { createServerFn } from '@tanstack/react-start'

export const greetUser = createServerFn({ method: 'GET' })
  .handler(async () => {
        return new Response('Hello, World!')
      })
    

await greetUser()