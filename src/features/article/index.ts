import { Hono } from 'hono'

const app = new Hono<{ Bindings: CloudflareBindings }>()

app.get('/', (c) => {
  return c.text('This a route for tech news')
})

//TODO: create an filtered route for userTags

export default app