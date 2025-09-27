export const ContactPage = () => {
  return (
    <main>
      {/* Hero Section */}
      <section class="bg-gradient-to-r from-black to-gray-900 text-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-6">Contact AInsight</h1>
          <p class="text-xl text-gray-200 max-w-3xl mx-auto">
            Ready to transform your workplace with AI? Get in touch with our experts today.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section class="py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <div class="bg-white p-8 rounded-xl shadow-lg">
              <h2 class="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              <form id="contact-form" class="space-y-6">
                <div>
                  <label for="name" class="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-ai-secondary focus:border-ai-secondary transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-ai-secondary focus:border-ai-secondary transition-colors"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label for="company" class="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                  <input 
                    type="text" 
                    id="company" 
                    name="company" 
                    class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-ai-secondary focus:border-ai-secondary transition-colors"
                    placeholder="Enter your company name"
                  />
                </div>

                <div>
                  <label for="service" class="block text-sm font-medium text-gray-700 mb-2">Service Interest</label>
                  <select 
                    id="service" 
                    name="service" 
                    class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-ai-secondary focus:border-ai-secondary transition-colors"
                  >
                    <option value="">Select a service</option>
                    <option value="ai-implementation">AI Implementation</option>
                    <option value="business-scaling">Business Scaling</option>
                    <option value="hr-consulting">HR Consulting</option>
                    <option value="workflow-automation">Workflow Automation</option>
                    <option value="talent-acquisition">Talent Acquisition</option>
                    <option value="performance-management">Performance Management</option>
                    <option value="training-development">Training & Development</option>
                    <option value="consultation">General Consultation</option>
                  </select>
                </div>

                <div>
                  <label for="message" class="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="5" 
                    required 
                    class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-ai-secondary focus:border-ai-secondary transition-colors"
                    placeholder="Tell us about your needs and how we can help..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  class="w-full py-3 px-6 rounded-md font-semibold transition-colors" style="background-color: black !important; color: #fbbf24 !important; border: 2px solid #fbbf24 !important;" onMouseOver="this.style.backgroundColor='#1f2937'" onMouseOut="this.style.backgroundColor='black'"
                >
                  <i class="fas fa-paper-plane mr-2"></i>
                  Send Message
                </button>
              </form>

              <div id="form-message" class="mt-4 p-4 rounded-md hidden"></div>
            </div>

            {/* Contact Information */}
            <div class="space-y-8">
              <div class="bg-gray-100 p-8 rounded-xl border border-gray-200">
                <h3 class="text-xl font-bold text-gray-900 mb-6">Get in Touch</h3>
                
                <div class="space-y-4">
                  <div class="flex items-center">
                    <div class="w-12 h-12 bg-black rounded-lg flex items-center justify-center mr-4 border border-ai-secondary">
                      <i class="fas fa-envelope text-ai-secondary"></i>
                    </div>
                    <div>
                      <h4 class="font-semibold text-gray-900">Email</h4>
                      <p class="text-gray-600">info@ainsight.com</p>
                    </div>
                  </div>

                  <div class="flex items-center">
                    <div class="w-12 h-12 bg-black rounded-lg flex items-center justify-center mr-4 border border-ai-secondary">
                      <i class="fas fa-phone text-ai-secondary"></i>
                    </div>
                    <div>
                      <h4 class="font-semibold text-gray-900">Phone</h4>
                      <p class="text-gray-600">+1 (555) 123-4567</p>
                    </div>
                  </div>

                  <div class="flex items-center">
                    <div class="w-12 h-12 bg-black rounded-lg flex items-center justify-center mr-4 border border-ai-secondary">
                      <i class="fas fa-map-marker-alt text-ai-secondary"></i>
                    </div>
                    <div>
                      <h4 class="font-semibold text-gray-900">Office</h4>
                      <p class="text-gray-600">123 Innovation Drive<br />Tech City, TC 12345</p>
                    </div>
                  </div>

                  <div class="flex items-center">
                    <div class="w-12 h-12 bg-black rounded-lg flex items-center justify-center mr-4 border border-ai-secondary">
                      <i class="fas fa-clock text-ai-secondary"></i>
                    </div>
                    <div>
                      <h4 class="font-semibold text-gray-900">Business Hours</h4>
                      <p class="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM<br />Weekend: By appointment</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Why Choose Us */}
              <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
                <h3 class="text-xl font-bold text-gray-900 mb-6">Why Choose AInsight?</h3>
                
                <div class="space-y-4">
                  <div class="flex items-start">
                    <i class="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                    <div>
                      <h4 class="font-semibold text-gray-900">Expert Team</h4>
                      <p class="text-gray-600 text-sm">Experienced AI and HR professionals</p>
                    </div>
                  </div>

                  <div class="flex items-start">
                    <i class="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                    <div>
                      <h4 class="font-semibold text-gray-900">Proven Results</h4>
                      <p class="text-gray-600 text-sm">Track record of successful implementations</p>
                    </div>
                  </div>

                  <div class="flex items-start">
                    <i class="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                    <div>
                      <h4 class="font-semibold text-gray-900">Custom Solutions</h4>
                      <p class="text-gray-600 text-sm">Tailored to your specific business needs</p>
                    </div>
                  </div>

                  <div class="flex items-start">
                    <i class="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                    <div>
                      <h4 class="font-semibold text-gray-900">Ongoing Support</h4>
                      <p class="text-gray-600 text-sm">Continuous optimization and maintenance</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div class="bg-black text-white p-8 rounded-xl border-2 border-ai-secondary">
                <h3 class="text-xl font-bold mb-6">Quick Actions</h3>
                
                <div class="space-y-3">
                  <a href="/services" class="block w-full text-left py-2 px-4 bg-white bg-opacity-20 rounded-md hover:bg-opacity-30 transition-colors">
                    <i class="fas fa-list mr-2"></i>
                    View Our Services
                  </a>
                  <a href="mailto:info@ainsight.com" class="block w-full text-left py-2 px-4 bg-white bg-opacity-20 rounded-md hover:bg-opacity-30 transition-colors">
                    <i class="fas fa-envelope mr-2"></i>
                    Send Direct Email
                  </a>
                  <a href="tel:+15551234567" class="block w-full text-left py-2 px-4 bg-white bg-opacity-20 rounded-md hover:bg-opacity-30 transition-colors">
                    <i class="fas fa-phone mr-2"></i>
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section class="bg-gray-100 py-16">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p class="text-xl text-gray-600">Quick answers to common questions about our services</p>
          </div>

          <div class="space-y-6">
            <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <h3 class="font-semibold text-gray-900 mb-2">How long does AI implementation typically take?</h3>
              <p class="text-gray-600">Implementation timelines vary based on project scope, but most initiatives are completed within 3-6 months. We provide detailed project timelines during our initial consultation.</p>
            </div>

            <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <h3 class="font-semibold text-gray-900 mb-2">Do you work with companies of all sizes?</h3>
              <p class="text-gray-600">Yes, we serve organizations from startups to Fortune 500 companies. Our solutions are scalable and can be customized for businesses of any size.</p>
            </div>

            <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <h3 class="font-semibold text-gray-900 mb-2">What industries do you specialize in?</h3>
              <p class="text-gray-600">While our solutions are industry-agnostic, we have particular expertise in technology, healthcare, finance, manufacturing, and professional services.</p>
            </div>

            <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <h3 class="font-semibold text-gray-900 mb-2">How do you ensure data security and privacy?</h3>
              <p class="text-gray-600">We follow industry best practices for data security, including encryption, secure access controls, and compliance with relevant regulations like GDPR and CCPA.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}