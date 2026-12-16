import { Hono } from 'hono'
import news from './features/news'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.route('/news', news)

export default app