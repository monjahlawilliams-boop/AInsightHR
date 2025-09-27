export const ServicesPage = () => {
  return (
    <main>
      {/* Hero Section */}
      <section class="bg-gradient-to-r from-ai-blue to-ai-light text-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p class="text-xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive AI and HR solutions designed to transform your workplace and drive business success.
          </p>
        </div>
      </section>

      {/* AI Services Section */}
      <section class="py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">
              <i class="fas fa-robot text-ai-blue mr-3"></i>
              AI Implementation Services
            </h2>
            <p class="text-xl text-gray-600">
              Harness the power of artificial intelligence to optimize your business processes
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="bg-white p-8 rounded-xl shadow-lg">
              <div class="flex items-center mb-6">
                <div class="w-12 h-12 bg-ai-blue rounded-lg flex items-center justify-center mr-4">
                  <i class="fas fa-cogs text-white"></i>
                </div>
                <h3 class="text-xl font-semibold text-gray-900">Workflow Automation</h3>
              </div>
              <p class="text-gray-600 mb-4">
                Identify and automate repetitive tasks to free up your team for strategic work. We implement AI-powered solutions that streamline processes and reduce manual errors.
              </p>
              <ul class="text-gray-600 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Process mapping and optimization</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Custom automation solutions</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Integration with existing systems</li>
              </ul>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-lg">
              <div class="flex items-center mb-6">
                <div class="w-12 h-12 bg-ai-blue rounded-lg flex items-center justify-center mr-4">
                  <i class="fas fa-brain text-white"></i>
                </div>
                <h3 class="text-xl font-semibold text-gray-900">Intelligent Decision Support</h3>
              </div>
              <p class="text-gray-600 mb-4">
                Leverage machine learning and predictive analytics to make data-driven decisions across all aspects of your business operations.
              </p>
              <ul class="text-gray-600 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Predictive analytics implementation</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Real-time dashboard creation</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Custom AI model development</li>
              </ul>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-lg">
              <div class="flex items-center mb-6">
                <div class="w-12 h-12 bg-ai-blue rounded-lg flex items-center justify-center mr-4">
                  <i class="fas fa-comments text-white"></i>
                </div>
                <h3 class="text-xl font-semibold text-gray-900">AI Chatbots & Virtual Assistants</h3>
              </div>
              <p class="text-gray-600 mb-4">
                Deploy intelligent chatbots and virtual assistants to handle customer inquiries, employee support, and routine communications 24/7.
              </p>
              <ul class="text-gray-600 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Custom chatbot development</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Natural language processing</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Multi-channel integration</li>
              </ul>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-lg">
              <div class="flex items-center mb-6">
                <div class="w-12 h-12 bg-ai-blue rounded-lg flex items-center justify-center mr-4">
                  <i class="fas fa-graduation-cap text-white"></i>
                </div>
                <h3 class="text-xl font-semibold text-gray-900">AI Training & Workshops</h3>
              </div>
              <p class="text-gray-600 mb-4">
                Empower your team with comprehensive AI literacy training and hands-on workshops to maximize the value of your AI investments.
              </p>
              <ul class="text-gray-600 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Executive AI strategy sessions</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Employee training programs</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Change management support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HR Services Section */}
      <section class="bg-gray-100 py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">
              <i class="fas fa-users text-ai-blue mr-3"></i>
              HR Consulting Services
            </h2>
            <p class="text-xl text-gray-600">
              Traditional HR excellence enhanced with modern AI capabilities
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-white p-6 rounded-lg shadow-md">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-ai-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <i class="fas fa-user-tie text-white text-2xl"></i>
                </div>
                <h3 class="text-lg font-semibold text-gray-900">Talent Acquisition</h3>
              </div>
              <ul class="text-gray-600 space-y-2 text-sm">
                <li>• AI-powered candidate screening</li>
                <li>• Bias-free recruitment processes</li>
                <li>• Predictive hiring analytics</li>
                <li>• Automated interview scheduling</li>
                <li>• Skills-based matching algorithms</li>
              </ul>
            </div>

            <div class="bg-white p-6 rounded-lg shadow-md">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-ai-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <i class="fas fa-chart-line text-white text-2xl"></i>
                </div>
                <h3 class="text-lg font-semibold text-gray-900">Performance Management</h3>
              </div>
              <ul class="text-gray-600 space-y-2 text-sm">
                <li>• Real-time performance tracking</li>
                <li>• AI-driven feedback systems</li>
                <li>• Goal alignment and monitoring</li>
                <li>• Predictive performance analytics</li>
                <li>• Automated review processes</li>
              </ul>
            </div>

            <div class="bg-white p-6 rounded-lg shadow-md">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-ai-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <i class="fas fa-book-open text-white text-2xl"></i>
                </div>
                <h3 class="text-lg font-semibold text-gray-900">Learning & Development</h3>
              </div>
              <ul class="text-gray-600 space-y-2 text-sm">
                <li>• Personalized learning paths</li>
                <li>• AI-curated content recommendations</li>
                <li>• Skills gap analysis</li>
                <li>• Micro-learning modules</li>
                <li>• Progress tracking and analytics</li>
              </ul>
            </div>

            <div class="bg-white p-6 rounded-lg shadow-md">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-ai-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <i class="fas fa-heart text-white text-2xl"></i>
                </div>
                <h3 class="text-lg font-semibold text-gray-900">Employee Engagement</h3>
              </div>
              <ul class="text-gray-600 space-y-2 text-sm">
                <li>• Sentiment analysis surveys</li>
                <li>• Engagement prediction models</li>
                <li>• Personalized retention strategies</li>
                <li>• Wellness program optimization</li>
                <li>• Culture assessment tools</li>
              </ul>
            </div>

            <div class="bg-white p-6 rounded-lg shadow-md">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-ai-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <i class="fas fa-balance-scale text-white text-2xl"></i>
                </div>
                <h3 class="text-lg font-semibold text-gray-900">Compliance & Risk</h3>
              </div>
              <ul class="text-gray-600 space-y-2 text-sm">
                <li>• Automated compliance monitoring</li>
                <li>• Risk assessment algorithms</li>
                <li>• Policy management systems</li>
                <li>• Audit trail automation</li>
                <li>• Regulatory change tracking</li>
              </ul>
            </div>

            <div class="bg-white p-6 rounded-lg shadow-md">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-ai-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <i class="fas fa-calculator text-white text-2xl"></i>
                </div>
                <h3 class="text-lg font-semibold text-gray-900">Compensation & Benefits</h3>
              </div>
              <ul class="text-gray-600 space-y-2 text-sm">
                <li>• Market rate analysis</li>
                <li>• Pay equity assessments</li>
                <li>• Benefits optimization</li>
                <li>• Total rewards modeling</li>
                <li>• Cost-benefit analytics</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section class="py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">Our Process</h2>
            <p class="text-xl text-gray-600">
              A proven methodology to ensure successful implementation and maximum ROI
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div class="text-center">
              <div class="w-16 h-16 bg-ai-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-white font-bold text-xl">1</span>
              </div>
              <h3 class="font-semibold text-gray-900 mb-2">Assessment</h3>
              <p class="text-gray-600 text-sm">We analyze your current processes and identify opportunities for AI integration.</p>
            </div>

            <div class="text-center">
              <div class="w-16 h-16 bg-ai-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-white font-bold text-xl">2</span>
              </div>
              <h3 class="font-semibold text-gray-900 mb-2">Strategy</h3>
              <p class="text-gray-600 text-sm">Develop a customized roadmap with clear milestones and expected outcomes.</p>
            </div>

            <div class="text-center">
              <div class="w-16 h-16 bg-ai-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-white font-bold text-xl">3</span>
              </div>
              <h3 class="font-semibold text-gray-900 mb-2">Implementation</h3>
              <p class="text-gray-600 text-sm">Deploy solutions with minimal disruption and comprehensive training.</p>
            </div>

            <div class="text-center">
              <div class="w-16 h-16 bg-ai-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-white font-bold text-xl">4</span>
              </div>
              <h3 class="font-semibold text-gray-900 mb-2">Optimization</h3>
              <p class="text-gray-600 text-sm">Continuously monitor and refine solutions for maximum efficiency.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section class="bg-ai-blue text-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 class="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p class="text-xl mb-8 text-blue-100">
            Let's discuss how our services can transform your organization.
          </p>
          <a href="/contact" class="bg-white text-ai-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Schedule a Free Consultation
          </a>
        </div>
      </section>
    </main>
  )
}