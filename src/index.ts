import { Hono } from 'hono'
import article from '@/features/article'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.route('/article', article)

export default app