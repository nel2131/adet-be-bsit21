import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import postRoute from './routes/post.routes.js'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.route('/posts', postRoute);

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})