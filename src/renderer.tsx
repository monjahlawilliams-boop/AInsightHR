import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children }) => {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>AInsight - AI-Powered HR Consulting</title>
        <meta name="description" content="AInsight helps companies leverage AI tools to create more efficient workplaces and offers comprehensive HR functions." />
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
        <link href="/static/style.css" rel="stylesheet" />
        <script>
          {`tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'ai-primary': '#000000',
                  'ai-secondary': '#fbbf24',
                  'ai-accent': '#f59e0b',
                  'ai-light': '#ffffff',
                  'ai-dark': '#1f2937'
                }
              }
            }
          }`}
        </script>
      </head>
      <body class="bg-white">
        <nav class="bg-black shadow-lg border-b-2 border-ai-secondary">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16">
              <div class="flex items-center">
                <a href="/" class="flex items-center space-x-2">
                  <i class="fas fa-brain text-ai-secondary text-2xl"></i>
                  <span class="font-bold text-xl text-white">AInsight</span>
                </a>
              </div>
              <div class="flex items-center space-x-8">
                <a href="/" class="text-white hover:text-ai-secondary transition-colors font-medium">Home</a>
                <a href="/services" class="text-white hover:text-ai-secondary transition-colors font-medium">Services</a>
                <a href="/contact" class="bg-ai-secondary text-black px-4 py-2 rounded-md hover:bg-ai-accent transition-colors font-semibold">Contact</a>
              </div>
            </div>
          </div>
        </nav>
        {children}
        <footer class="bg-black text-white py-12 border-t-2 border-ai-secondary">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div class="flex items-center space-x-2 mb-4">
                  <i class="fas fa-brain text-ai-secondary text-xl"></i>
                  <span class="font-bold text-lg text-ai-secondary">AInsight</span>
                </div>
                <p class="text-gray-300">Empowering businesses through AI-driven HR solutions and innovative workplace strategies.</p>
              </div>
              <div>
                <h3 class="font-semibold mb-4 text-ai-secondary">Services</h3>
                <ul class="space-y-2 text-gray-300">
                  <li>AI Implementation</li>
                  <li>Business Scaling</li>
                  <li>HR Consulting</li>
                  <li>Workflow Optimization</li>
                  <li>Employee Training</li>
                </ul>
              </div>
              <div>
                <h3 class="font-semibold mb-4 text-ai-secondary">Contact</h3>
                <div class="space-y-2 text-gray-300">
                  <div><i class="fas fa-envelope mr-2 text-ai-secondary"></i>info@ainsight.com</div>
                  <div><i class="fas fa-phone mr-2 text-ai-secondary"></i>+1 (555) 123-4567</div>
                </div>
              </div>
            </div>
            <div class="border-t border-ai-secondary mt-8 pt-8 text-center text-gray-300">
              <p>&copy; 2024 AInsight. All rights reserved.</p>
            </div>
          </div>
        </footer>
        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
        <script src="/static/app.js"></script>
      </body>
    </html>
  )
})