import { Hono } from 'hono';

const apiRouter = new Hono<{ Bindings: CloudflareBindings }>();

apiRouter.get('/hello', (c) => {
    return c.json({ message: 'Hello from API!' })
})

export {
    apiRouter
}