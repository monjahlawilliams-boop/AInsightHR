export const HomePage = () => {
  return (
    <main>
      {/* Hero Section */}
      <section class="bg-gradient-to-r from-black to-gray-900 text-white py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 class="text-4xl md:text-6xl font-bold mb-6">
            Transform Your Workplace with 
            <span class="text-ai-secondary"> AI-Powered HR</span>
          </h1>
          <p class="text-xl md:text-2xl mb-8 text-gray-200">
            AInsight helps companies leverage cutting-edge AI tools to create more efficient workplaces, 
            deliver comprehensive HR solutions, and scale sustainably for long-term growth.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="/services" class="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors shadow-lg">
              Explore Services
            </a>
            <a href="/contact" class="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition-colors shadow-lg">
              Get Started
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section class="py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose AInsight?
            </h2>
            <p class="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine human expertise with artificial intelligence to revolutionize how businesses manage their workforce.
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200">
              <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-ai-secondary">
                <i class="fas fa-robot text-ai-secondary text-2xl"></i>
              </div>
              <h3 class="text-xl font-semibold text-gray-900 mb-4">AI Implementation</h3>
              <p class="text-gray-600">
                Seamlessly integrate AI tools into your existing workflows to boost productivity and reduce manual tasks.
              </p>
            </div>

            <div class="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200">
              <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-ai-secondary">
                <i class="fas fa-users text-ai-secondary text-2xl"></i>
              </div>
              <h3 class="text-xl font-semibold text-gray-900 mb-4">HR Excellence</h3>
              <p class="text-gray-600">
                Comprehensive HR services from recruitment to employee development, enhanced by intelligent automation.
              </p>
            </div>

            <div class="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200">
              <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-ai-secondary">
                <i class="fas fa-chart-line text-ai-secondary text-2xl"></i>
              </div>
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Data-Driven Insights</h3>
              <p class="text-gray-600">
                Make informed decisions with advanced analytics and AI-powered insights about your workforce.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section class="bg-gray-100 py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p class="text-xl text-gray-600">
              Comprehensive AI and HR solutions tailored to your business needs
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <i class="fas fa-cogs text-black text-3xl mb-4"></i>
              <h3 class="font-semibold text-gray-900 mb-2">Workflow Automation</h3>
              <p class="text-gray-600 text-sm">Streamline processes with intelligent automation solutions.</p>
            </div>

            <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <i class="fas fa-user-tie text-black text-3xl mb-4"></i>
              <h3 class="font-semibold text-gray-900 mb-2">Talent Acquisition</h3>
              <p class="text-gray-600 text-sm">AI-enhanced recruitment and candidate screening processes.</p>
            </div>

            <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <i class="fas fa-graduation-cap text-black text-3xl mb-4"></i>
              <h3 class="font-semibold text-gray-900 mb-2">Employee Training</h3>
              <p class="text-gray-600 text-sm">Personalized learning paths powered by artificial intelligence.</p>
            </div>

            <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <i class="fas fa-rocket text-black text-3xl mb-4"></i>
              <h3 class="font-semibold text-gray-900 mb-2">Business Scaling</h3>
              <p class="text-gray-600 text-sm">Strategic solutions to help your business grow efficiently and sustainably.</p>
            </div>
          </div>

          <div class="text-center mt-12">
            <a href="/services" class="px-8 py-3 rounded-lg font-semibold transition-colors" style="background-color: black !important; color: #fbbf24 !important; border: 2px solid #fbbf24 !important; text-decoration: none;" onMouseOver="this.style.backgroundColor='#1f2937'" onMouseOut="this.style.backgroundColor='black'">
              View All Services
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section class="bg-black text-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Workplace?
          </h2>
          <p class="text-xl mb-8 text-gray-200">
            Let's discuss how AInsight can help your company leverage AI for better HR outcomes.
          </p>
          <a href="/contact" class="px-8 py-3 rounded-lg font-semibold transition-colors" style="background-color: #fbbf24 !important; color: black !important; text-decoration: none;" onMouseOver="this.style.backgroundColor='#f59e0b'" onMouseOut="this.style.backgroundColor='#fbbf24'">
            Schedule a Consultation
          </a>
        </div>
      </section>
    </main>
  )
}