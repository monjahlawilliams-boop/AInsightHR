export const ServicesPage = () => {
  return (
    <main>
      {/* Hero Section */}
      <section class="bg-gradient-to-r from-black to-gray-900 text-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p class="text-xl text-gray-200 max-w-3xl mx-auto">
            Comprehensive AI and HR solutions designed to transform your workplace and drive business success.
          </p>
        </div>
      </section>

      {/* AI Services Section */}
      <section class="py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">
              <i class="fas fa-robot text-black mr-3"></i>
              AI Implementation Services
            </h2>
            <p class="text-xl text-gray-600">
              Harness the power of artificial intelligence to optimize your business processes
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <div class="flex items-center mb-6">
                <div class="w-12 h-12 bg-black rounded-lg flex items-center justify-center mr-4 border border-ai-secondary">
                  <i class="fas fa-cogs text-ai-secondary"></i>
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

            <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <div class="flex items-center mb-6">
                <div class="w-12 h-12 bg-black rounded-lg flex items-center justify-center mr-4 border border-ai-secondary">
                  <i class="fas fa-brain text-ai-secondary"></i>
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

            <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <div class="flex items-center mb-6">
                <div class="w-12 h-12 bg-black rounded-lg flex items-center justify-center mr-4 border border-ai-secondary">
                  <i class="fas fa-comments text-ai-secondary"></i>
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

            <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <div class="flex items-center mb-6">
                <div class="w-12 h-12 bg-black rounded-lg flex items-center justify-center mr-4 border border-ai-secondary">
                  <i class="fas fa-graduation-cap text-ai-secondary"></i>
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
              <i class="fas fa-users text-black mr-3"></i>
              HR Consulting Services
            </h2>
            <p class="text-xl text-gray-600">
              Traditional HR excellence enhanced with modern AI capabilities
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-ai-secondary">
                  <i class="fas fa-user-tie text-ai-secondary text-2xl"></i>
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

            <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-ai-secondary">
                  <i class="fas fa-chart-line text-ai-secondary text-2xl"></i>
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

            <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-ai-secondary">
                  <i class="fas fa-book-open text-ai-secondary text-2xl"></i>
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

            <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-ai-secondary">
                  <i class="fas fa-heart text-ai-secondary text-2xl"></i>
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

            <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-ai-secondary">
                  <i class="fas fa-balance-scale text-ai-secondary text-2xl"></i>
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

            <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-ai-secondary">
                  <i class="fas fa-calculator text-ai-secondary text-2xl"></i>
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

      {/* Business Scaling Services Section */}
      <section class="py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">
              <i class="fas fa-rocket text-black mr-3"></i>
              Business Scaling Services
            </h2>
            <p class="text-xl text-gray-600">
              Strategic solutions to help your business grow efficiently and sustainably
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <div class="flex items-center mb-6">
                <div class="w-12 h-12 bg-black rounded-lg flex items-center justify-center mr-4 border border-ai-secondary">
                  <i class="fas fa-expand-arrows-alt text-ai-secondary"></i>
                </div>
                <h3 class="text-xl font-semibold text-gray-900">Scalable Infrastructure Design</h3>
              </div>
              <p class="text-gray-600 mb-4">
                Build robust systems and processes that grow with your business. We design scalable HR infrastructure that supports expansion without compromising efficiency or quality.
              </p>
              <ul class="text-gray-600 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Scalable organizational structures</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Process standardization frameworks</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Technology stack optimization</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Multi-location coordination systems</li>
              </ul>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <div class="flex items-center mb-6">
                <div class="w-12 h-12 bg-black rounded-lg flex items-center justify-center mr-4 border border-ai-secondary">
                  <i class="fas fa-users-cog text-ai-secondary"></i>
                </div>
                <h3 class="text-xl font-semibold text-gray-900">Rapid Team Expansion</h3>
              </div>
              <p class="text-gray-600 mb-4">
                Scale your team quickly and effectively with AI-powered recruitment and onboarding processes that maintain quality while accelerating growth.
              </p>
              <ul class="text-gray-600 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Bulk recruitment strategies</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Automated onboarding pipelines</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Skills-based team composition</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Remote workforce integration</li>
              </ul>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <div class="flex items-center mb-6">
                <div class="w-12 h-12 bg-black rounded-lg flex items-center justify-center mr-4 border border-ai-secondary">
                  <i class="fas fa-chart-area text-ai-secondary"></i>
                </div>
                <h3 class="text-xl font-semibold text-gray-900">Growth Analytics & Planning</h3>
              </div>
              <p class="text-gray-600 mb-4">
                Make data-driven scaling decisions with predictive analytics and workforce planning tools that anticipate your needs and optimize resource allocation.
              </p>
              <ul class="text-gray-600 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Workforce demand forecasting</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Resource allocation optimization</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Growth trajectory modeling</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>ROI tracking and optimization</li>
              </ul>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <div class="flex items-center mb-6">
                <div class="w-12 h-12 bg-black rounded-lg flex items-center justify-center mr-4 border border-ai-secondary">
                  <i class="fas fa-sitemap text-ai-secondary"></i>
                </div>
                <h3 class="text-xl font-semibold text-gray-900">Operational Excellence</h3>
              </div>
              <p class="text-gray-600 mb-4">
                Streamline operations to maintain quality and efficiency as you scale. Implement systems that ensure consistent performance across all levels of growth.
              </p>
              <ul class="text-gray-600 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Standard operating procedures</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Quality assurance frameworks</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Performance monitoring systems</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Continuous improvement processes</li>
              </ul>
            </div>
          </div>

          {/* Scaling Challenges We Solve */}
          <div class="mt-16">
            <div class="text-center mb-12">
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Scaling Challenges We Solve</h3>
              <p class="text-lg text-gray-600">Common obstacles businesses face during growth and how we address them</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div class="bg-red-50 border-l-4 border-red-400 p-6 rounded-r-lg">
                <div class="flex items-center mb-3">
                  <i class="fas fa-exclamation-triangle text-red-400 mr-3"></i>
                  <h4 class="font-semibold text-gray-900">Hiring Bottlenecks</h4>
                </div>
                <p class="text-gray-600 text-sm mb-2">Traditional recruitment can't keep pace with rapid growth needs.</p>
                <p class="text-green-600 text-sm font-medium">✓ AI-powered bulk recruitment and automated screening</p>
              </div>

              <div class="bg-red-50 border-l-4 border-red-400 p-6 rounded-r-lg">
                <div class="flex items-center mb-3">
                  <i class="fas fa-exclamation-triangle text-red-400 mr-3"></i>
                  <h4 class="font-semibold text-gray-900">Process Breakdown</h4>
                </div>
                <p class="text-gray-600 text-sm mb-2">Manual processes become inefficient and error-prone at scale.</p>
                <p class="text-green-600 text-sm font-medium">✓ Automated workflow design and process optimization</p>
              </div>

              <div class="bg-red-50 border-l-4 border-red-400 p-6 rounded-r-lg">
                <div class="flex items-center mb-3">
                  <i class="fas fa-exclamation-triangle text-red-400 mr-3"></i>
                  <h4 class="font-semibold text-gray-900">Culture Dilution</h4>
                </div>
                <p class="text-gray-600 text-sm mb-2">Company culture weakens as teams grow and become distributed.</p>
                <p class="text-green-600 text-sm font-medium">✓ Culture preservation frameworks and engagement systems</p>
              </div>

              <div class="bg-red-50 border-l-4 border-red-400 p-6 rounded-r-lg">
                <div class="flex items-center mb-3">
                  <i class="fas fa-exclamation-triangle text-red-400 mr-3"></i>
                  <h4 class="font-semibold text-gray-900">Communication Gaps</h4>
                </div>
                <p class="text-gray-600 text-sm mb-2">Information silos form as organizational complexity increases.</p>
                <p class="text-green-600 text-sm font-medium">✓ AI-enhanced communication platforms and knowledge systems</p>
              </div>

              <div class="bg-red-50 border-l-4 border-red-400 p-6 rounded-r-lg">
                <div class="flex items-center mb-3">
                  <i class="fas fa-exclamation-triangle text-red-400 mr-3"></i>
                  <h4 class="font-semibold text-gray-900">Quality Control</h4>
                </div>
                <p class="text-gray-600 text-sm mb-2">Maintaining standards becomes difficult with rapid expansion.</p>
                <p class="text-green-600 text-sm font-medium">✓ Automated quality assurance and monitoring systems</p>
              </div>

              <div class="bg-red-50 border-l-4 border-red-400 p-6 rounded-r-lg">
                <div class="flex items-center mb-3">
                  <i class="fas fa-exclamation-triangle text-red-400 mr-3"></i>
                  <h4 class="font-semibold text-gray-900">Resource Planning</h4>
                </div>
                <p class="text-gray-600 text-sm mb-2">Difficulty predicting and planning for future resource needs.</p>
                <p class="text-green-600 text-sm font-medium">✓ Predictive analytics and workforce planning tools</p>
              </div>
            </div>
          </div>

          {/* Scaling Success Metrics */}
          <div class="mt-16 bg-black text-white p-8 rounded-xl border-2 border-ai-secondary">
            <div class="text-center mb-8">
              <h3 class="text-2xl font-bold mb-4">Scaling Success Metrics</h3>
              <p class="text-gray-200">Key performance indicators we help you achieve during growth phases</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div class="text-center">
                <div class="text-3xl font-bold text-ai-secondary mb-2">50%</div>
                <div class="text-sm text-gray-200">Faster hiring with AI recruitment</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-bold text-ai-secondary mb-2">80%</div>
                <div class="text-sm text-gray-200">Reduction in manual processes</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-bold text-ai-secondary mb-2">3x</div>
                <div class="text-sm text-gray-200">Improvement in team productivity</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-bold text-ai-secondary mb-2">95%</div>
                <div class="text-sm text-gray-200">Employee satisfaction retention during growth</div>
              </div>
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
              <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-ai-secondary">
                <span class="text-ai-secondary font-bold text-xl">1</span>
              </div>
              <h3 class="font-semibold text-gray-900 mb-2">Assessment</h3>
              <p class="text-gray-600 text-sm">We analyze your current processes and identify opportunities for AI integration.</p>
            </div>

            <div class="text-center">
              <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-ai-secondary">
                <span class="text-ai-secondary font-bold text-xl">2</span>
              </div>
              <h3 class="font-semibold text-gray-900 mb-2">Strategy</h3>
              <p class="text-gray-600 text-sm">Develop a customized roadmap with clear milestones and expected outcomes.</p>
            </div>

            <div class="text-center">
              <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-ai-secondary">
                <span class="text-ai-secondary font-bold text-xl">3</span>
              </div>
              <h3 class="font-semibold text-gray-900 mb-2">Implementation</h3>
              <p class="text-gray-600 text-sm">Deploy solutions with minimal disruption and comprehensive training.</p>
            </div>

            <div class="text-center">
              <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-ai-secondary">
                <span class="text-ai-secondary font-bold text-xl">4</span>
              </div>
              <h3 class="font-semibold text-gray-900 mb-2">Optimization</h3>
              <p class="text-gray-600 text-sm">Continuously monitor and refine solutions for maximum efficiency.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section class="bg-black text-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 class="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p class="text-xl mb-8 text-gray-200">
            Let's discuss how our services can transform your organization.
          </p>
          <a href="/contact" class="px-8 py-3 rounded-lg font-semibold transition-colors" style="background-color: #fbbf24 !important; color: black !important; text-decoration: none;" onMouseOver="this.style.backgroundColor='#f59e0b'" onMouseOut="this.style.backgroundColor='#fbbf24'">
            Schedule a Free Consultation
          </a>
        </div>
      </section>
    </main>
  )
}