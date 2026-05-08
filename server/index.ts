import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

app.get('/api/hello', (c) => c.json({ message: 'Hello from Hono!' }))

const port = 3001
serve({ fetch: app.fetch, port })
console.log(`API listening on http://localhost:${port}`)
