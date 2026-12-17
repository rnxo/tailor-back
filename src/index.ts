import { Hono } from 'hono'
import news from '@/features/article'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.route('/news', news)

export default app