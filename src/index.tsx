import { Hono } from 'hono'
import { renderer } from './renderer'
import { apiRouter } from "./api/api";

const app = new Hono<{ Bindings: CloudflareBindings }>();

app.use(renderer)

app.get('/', (c) => {
  return c.render(<h1>Hello!</h1>)
})

app.route('/api', apiRouter);

export default app
