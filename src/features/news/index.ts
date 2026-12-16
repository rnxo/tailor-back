import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('This a route for tech news')
})

export default app