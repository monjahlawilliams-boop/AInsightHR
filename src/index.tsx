import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'
import { renderer } from './renderer'
import { HomePage } from './pages/HomePage'
import { ServicesPage } from './pages/ServicesPage'
import { ContactPage } from './pages/ContactPage'

const app = new Hono()

// Enable CORS for API routes
app.use('/api/*', cors())

// Serve static files
app.use('/static/*', serveStatic({ root: './public' }))

// Use JSX renderer for all routes
app.use(renderer)

// Routes
app.get('/', (c) => {
  return c.render(<HomePage />)
})

app.get('/services', (c) => {
  return c.render(<ServicesPage />)
})

app.get('/contact', (c) => {
  return c.render(<ContactPage />)
})

// API route for contact form
app.post('/api/contact', async (c) => {
  try {
    const { name, email, company, message } = await c.req.json()
    
    // In a real application, you would save this to a database
    // or send an email notification
    console.log('Contact form submission:', { name, email, company, message })
    
    return c.json({ success: true, message: 'Thank you for your inquiry. We will get back to you soon!' })
  } catch (error) {
    return c.json({ success: false, message: 'There was an error processing your request.' }, 400)
  }
})

export default app
