export const pages = [
    {
        id: "page_001",
        title: "About Us",
        slug: "about",
        content: `
      <div class="prose prose-lg max-w-none">
        <div class="text-center mb-12">
          <h1 class="text-5xl font-bold mb-6">About NextBlog</h1>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            We're passionate about sharing knowledge and helping developers grow. Our mission is to create high-quality content that empowers the developer community.
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 class="text-3xl font-bold mb-6">Our Story</h2>
            <p class="mb-4">
              NextBlog was founded in 2024 with a simple vision: to create a platform where developers can access the latest insights, tutorials, and best practices in web development.
            </p>
            <p class="mb-4">
              What started as a small blog has grown into a comprehensive resource covering everything from frontend frameworks to backend architecture, DevOps practices, and emerging technologies.
            </p>
            <p>
              We believe that knowledge should be accessible, practical, and immediately applicable. That's why our content focuses on real-world examples and hands-on tutorials that you can implement right away.
            </p>
          </div>
          <div class="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop" alt="Team collaboration" class="w-full h-64 object-cover rounded-xl mb-4">
            <p class="text-sm text-gray-600 text-center">Our distributed team working together</p>
          </div>
        </div>

        <div class="bg-gray-50 p-12 rounded-3xl mb-16">
          <h2 class="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div class="grid md:grid-cols-3 gap-8">
            <div class="text-center">
              <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
              <h3 class="text-xl font-semibold mb-3">Quality Content</h3>
              <p class="text-gray-600">Every article is thoroughly researched, tested, and reviewed to ensure accuracy and relevance.</p>
            </div>
            <div class="text-center">
              <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
              <h3 class="text-xl font-semibold mb-3">Community First</h3>
              <p class="text-gray-600">We prioritize the needs of our developer community and actively listen to feedback.</p>
            </div>
            <div class="text-center">
              <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h3 class="text-xl font-semibold mb-3">Innovation</h3>
              <p class="text-gray-600">We stay ahead of the curve, covering the latest technologies and development practices.</p>
            </div>
          </div>
        </div>

        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold mb-6">Join Our Community</h2>
          <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Ready to level up your development skills? Subscribe to our newsletter and never miss the latest tutorials and insights.
          </p>
          <div class="max-w-md mx-auto">
            <div class="flex gap-4">
              <input type="email" placeholder="Enter your email" class="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <button class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Subscribe</button>
            </div>
          </div>
        </div>

        <div class="border-t pt-12">
          <h2 class="text-3xl font-bold text-center mb-8">Contact Information</h2>
          <div class="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div class="bg-white p-6 rounded-xl border">
              <h3 class="text-xl font-semibold mb-4">General Inquiries</h3>
              <p class="text-gray-600 mb-2">📧 hello@nextblog.dev</p>
              <p class="text-gray-600 mb-2">📱 +1 (555) 123-4567</p>
              <p class="text-gray-600">🕒 Monday - Friday, 9AM - 5PM PST</p>
            </div>
            <div class="bg-white p-6 rounded-xl border">
              <h3 class="text-xl font-semibold mb-4">Content Partnerships</h3>
              <p class="text-gray-600 mb-2">📧 partnerships@nextblog.dev</p>
              <p class="text-gray-600 mb-2">💼 For collaboration opportunities</p>
              <p class="text-gray-600">📝 Guest writing inquiries</p>
            </div>
          </div>
        </div>
      </div>
    `,
        excerpt: "Learn about NextBlog's mission to empower developers with high-quality content, tutorials, and insights. Discover our story, values, and how to get involved with our community.",
        featuredImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=600&fit=crop",
        status: "published" as const,
        publishedAt: new Date('2024-01-01T00:00:00Z').toISOString(),
        scheduledAt: null,
        seoId: "seo_page_001",
        pageType: "standard",
        customData: null,
        createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
        updatedAt: new Date('2024-01-01T00:00:00Z').toISOString(),
    },
    {
        id: "page_002",
        title: "Contact Us",
        slug: "contact",
        content: `
      <div class="prose prose-lg max-w-none">
        <div class="text-center mb-12">
          <h1 class="text-5xl font-bold mb-6">Get in Touch</h1>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Have a question, suggestion, or want to collaborate? We'd love to hear from you. Reach out using any of the methods below.
          </p>
        </div>

        <div class="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 class="text-3xl font-bold mb-8">Contact Information</h2>
            
            <div class="space-y-6">
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-semibold mb-1">Email</h3>
                  <p class="text-gray-600 mb-1">hello@nextblog.dev</p>
                  <p class="text-sm text-gray-500">We typically respond within 24 hours</p>
                </div>
              </div>

              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-semibold mb-1">Phone</h3>
                  <p class="text-gray-600 mb-1">+1 (555) 123-4567</p>
                  <p class="text-sm text-gray-500">Monday - Friday, 9AM - 5PM PST</p>
                </div>
              </div>

              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-semibold mb-1">Office</h3>
                  <p class="text-gray-600 mb-1">123 Developer Street</p>
                  <p class="text-gray-600 mb-1">San Francisco, CA 94107</p>
                  <p class="text-sm text-gray-500">By appointment only</p>
                </div>
              </div>
            </div>

            <div class="mt-12">
              <h3 class="text-xl font-semibold mb-4">Follow Us</h3>
              <div class="flex space-x-4">
                <a href="#" class="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" class="w-10 h-10 bg-gray-800 text-white rounded-lg flex items-center justify-center hover:bg-gray-900 transition-colors">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a href="#" class="w-10 h-10 bg-blue-700 text-white rounded-lg flex items-center justify-center hover:bg-blue-800 transition-colors">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div class="bg-gray-50 p-8 rounded-2xl">
            <h2 class="text-2xl font-bold mb-6">Send us a Message</h2>
            
            <form class="space-y-6">
              <div class="grid md:grid-cols-2 gap-4">
                <div>
                  <label for="firstName" class="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                  <input type="text" id="firstName" name="firstName" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                </div>
                <div>
                  <label for="lastName" class="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                  <input type="text" id="lastName" name="lastName" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                </div>
              </div>

              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <input type="email" id="email" name="email" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>

              <div>
                <label for="subject" class="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
                <select id="subject" name="subject" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="technical">Technical Support</option>
                  <option value="partnership">Partnership</option>
                  <option value="guest-writing">Guest Writing</option>
                  <option value="feedback">Feedback</option>
                </select>
              </div>

              <div>
                <label for="message" class="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                <textarea id="message" name="message" rows="6" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Tell us how we can help you..."></textarea>
              </div>

              <div class="flex items-start">
                <input type="checkbox" id="newsletter" name="newsletter" class="mt-1 mr-3">
                <label for="newsletter" class="text-sm text-gray-600">
                  I'd like to receive updates about new content and features
                </label>
              </div>

              <button type="submit" class="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div class="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl text-center">
          <h2 class="text-2xl font-bold mb-4">Quick Response Times</h2>
          <p class="text-gray-600 mb-6">We pride ourselves on quick and helpful responses. Here's what you can expect:</p>
          
          <div class="grid md:grid-cols-3 gap-6">
            <div>
              <div class="text-3xl font-bold text-blue-600 mb-2">< 24h</div>
              <div class="text-sm text-gray-600">Email responses</div>
            </div>
            <div>
              <div class="text-3xl font-bold text-green-600 mb-2">< 2h</div>
              <div class="text-sm text-gray-600">Critical issues</div>
            </div>
            <div>
              <div class="text-3xl font-bold text-purple-600 mb-2">< 1 week</div>
              <div class="text-sm text-gray-600">Partnership discussions</div>
            </div>
          </div>
        </div>
      </div>
    `,
        excerpt: "Get in touch with NextBlog for questions, partnerships, or technical support. Multiple contact methods available with quick response times.",
        featuredImage: "https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1200&h=600&fit=crop",
        status: "published" as const,
        publishedAt: new Date('2024-01-01T00:00:00Z').toISOString(),
        scheduledAt: null,
        seoId: "seo_page_002",
        pageType: "contact",
        customData: null,
        createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
        updatedAt: new Date('2024-01-01T00:00:00Z').toISOString(),
    },
    {
        id: "page_003",
        title: "Privacy Policy",
        slug: "privacy",
        content: `
      <div class="prose prose-lg max-w-none">
        <h1 class="text-4xl font-bold mb-8">Privacy Policy</h1>
        
        <p class="text-lg text-gray-600 mb-8">
          <strong>Last updated:</strong> March 1, 2024
        </p>

        <div class="bg-blue-50 border-l-4 border-blue-400 p-6 mb-8">
          <p class="text-blue-800">
            <strong>TL;DR:</strong> We respect your privacy. We collect minimal data, don't sell your information, and give you control over your data. Read on for the details.
          </p>
        </div>

        <h2 class="text-2xl font-bold mt-12 mb-6">1. Information We Collect</h2>
        
        <h3 class="text-xl font-semibold mb-4">Information You Provide</h3>
        <ul class="mb-6">
          <li><strong>Account Information:</strong> When you create an account, we collect your email address, username, and any profile information you choose to provide.</li>
          <li><strong>Content:</strong> Comments, forum posts, and other content you submit to our platform.</li>
          <li><strong>Communications:</strong> When you contact us, we keep records of your communications to help solve any issues.</li>
          <li><strong>Newsletter Subscriptions:</strong> Email address and preferences for our newsletter.</li>
        </ul>

        <h3 class="text-xl font-semibold mb-4">Information We Collect Automatically</h3>
        <ul class="mb-6">
          <li><strong>Usage Data:</strong> How you interact with our site, including pages visited, time spent, and features used.</li>
          <li><strong>Device Information:</strong> Browser type, operating system, IP address, and device identifiers.</li>
          <li><strong>Cookies:</strong> We use cookies and similar technologies for functionality and analytics.</li>
        </ul>

        <h2 class="text-2xl font-bold mt-12 mb-6">2. How We Use Your Information</h2>
        
        <div class="grid md:grid-cols-2 gap-8 mb-8">
          <div class="bg-white p-6 border rounded-lg">
            <h3 class="text-lg font-semibold mb-3">Service Provision</h3>
            <ul class="text-sm space-y-1">
              <li>• Provide and maintain our services</li>
              <li>• Process your transactions</li>
              <li>• Send you technical notices and updates</li>
              <li>• Respond to your comments and questions</li>
            </ul>
          </div>
          <div class="bg-white p-6 border rounded-lg">
            <h3 class="text-lg font-semibold mb-3">Improvement & Analytics</h3>
            <ul class="text-sm space-y-1">
              <li>• Understand how you use our services</li>
              <li>• Improve our website and services</li>
              <li>• Develop new features</li>
              <li>• Conduct research and analytics</li>
            </ul>
          </div>
        </div>

        <h2 class="text-2xl font-bold mt-12 mb-6">3. Information Sharing</h2>
        
        <p class="mb-6">We do not sell, trade, or otherwise transfer your personal information to third parties, except in the following limited circumstances:</p>

        <div class="bg-gray-50 p-6 rounded-lg mb-8">
          <h3 class="text-lg font-semibold mb-4">When We May Share Information</h3>
          <ul class="space-y-3">
            <li>
              <strong>Service Providers:</strong> We work with trusted third-party companies to help us provide our services (hosting, analytics, email delivery). These companies are contractually bound to protect your information.
            </li>
            <li>
              <strong>Legal Requirements:</strong> We may disclose information if required by law or in response to valid requests by public authorities.
            </li>
            <li>
              <strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction.
            </li>
            <li>
              <strong>Protection:</strong> To protect the rights, property, or safety of NextBlog, our users, or the public.
            </li>
          </ul>
        </div>

        <h2 class="text-2xl font-bold mt-12 mb-6">4. Data Security</h2>
        
        <p class="mb-6">We implement appropriate technical and organizational security measures to protect your personal information:</p>

        <div class="grid md:grid-cols-3 gap-6 mb-8">
          <div class="text-center p-4">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
              </svg>
            </div>
            <h3 class="font-semibold mb-2">Encryption</h3>
            <p class="text-sm text-gray-600">All data in transit is encrypted using SSL/TLS</p>
          </div>
          <div class="text-center p-4">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
            <h3 class="font-semibold mb-2">Access Controls</h3>
            <p class="text-sm text-gray-600">Strict access controls and authentication</p>
          </div>
          <div class="text-center p-4">
            <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"></path>
              </svg>
            </div>
            <h3 class="font-semibold mb-2">Regular Backups</h3>
            <p class="text-sm text-gray-600">Secure, encrypted backups and monitoring</p>
          </div>
        </div>

        <h2 class="text-2xl font-bold mt-12 mb-6">5. Your Rights and Choices</h2>
        
        <p class="mb-6">Depending on your location, you may have the following rights regarding your personal information:</p>

        <div class="space-y-4 mb-8">
          <div class="flex items-start space-x-3">
            <span class="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">1</span>
            <div>
              <h3 class="font-semibold">Access</h3>
              <p class="text-gray-600">Request a copy of the personal information we hold about you.</p>
            </div>
          </div>
          <div class="flex items-start space-x-3">
            <span class="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">2</span>
            <div>
              <h3 class="font-semibold">Correction</h3>
              <p class="text-gray-600">Request that we correct any inaccurate or incomplete information.</p>
            </div>
          </div>
          <div class="flex items-start space-x-3">
            <span class="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">3</span>
            <div>
              <h3 class="font-semibold">Deletion</h3>
              <p class="text-gray-600">Request that we delete your personal information (subject to certain exceptions).</p>
            </div>
          </div>
          <div class="flex items-start space-x-3">
            <span class="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">4</span>
            <div>
              <h3 class="font-semibold">Portability</h3>
              <p class="text-gray-600">Request a copy of your data in a machine-readable format.</p>
            </div>
          </div>
          <div class="flex items-start space-x-3">
            <span class="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">5</span>
            <div>
              <h3 class="font-semibold">Opt-out</h3>
              <p class="text-gray-600">Unsubscribe from marketing communications at any time.</p>
            </div>
          </div>
        </div>

        <div class="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8">
          <h3 class="font-semibold text-yellow-800 mb-2">How to Exercise Your Rights</h3>
          <p class="text-yellow-700">To exercise any of these rights, please contact us at <a href="mailto:privacy@nextblog.dev" class="underline">privacy@nextblog.dev</a>. We'll respond to your request within 30 days.</p>
        </div>

        <h2 class="text-2xl font-bold mt-12 mb-6">6. Cookies and Tracking</h2>
        
        <p class="mb-6">We use cookies and similar technologies to improve your experience on our site:</p>

        <div class="overflow-x-auto mb-8">
          <table class="w-full border-collapse border border-gray-300">
            <thead>
              <tr class="bg-gray-50">
                <th class="border border-gray-300 px-4 py-2 text-left">Cookie Type</th>
                <th class="border border-gray-300 px-4 py-2 text-left">Purpose</th>
                <th class="border border-gray-300 px-4 py-2 text-left">Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="border border-gray-300 px-4 py-2"><strong>Essential</strong></td>
                <td class="border border-gray-300 px-4 py-2">Required for basic site functionality</td>
                <td class="border border-gray-300 px-4 py-2">Session/1 year</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="border border-gray-300 px-4 py-2"><strong>Analytics</strong></td>
                <td class="border border-gray-300 px-4 py-2">Help us understand site usage</td>
                <td class="border border-gray-300 px-4 py-2">2 years</td>
              </tr>
              <tr>
                <td class="border border-gray-300 px-4 py-2"><strong>Preferences</strong></td>
                <td class="border border-gray-300 px-4 py-2">Remember your settings and preferences</td>
                <td class="border border-gray-300 px-4 py-2">1 year</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 class="text-2xl font-bold mt-12 mb-6">7. International Data Transfers</h2>
        
        <p class="mb-6">Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place through:</p>
        <ul class="mb-8">
          <li>• Adequacy decisions by relevant authorities</li>
          <li>• Standard contractual clauses</li>
          <li>• Certification schemes</li>
          <li>• Binding corporate rules</li>
        </ul>

        <h2 class="text-2xl font-bold mt-12 mb-6">8. Children's Privacy</h2>
        
        <p class="mb-8">Our services are not intended for children under 13. We do not knowingly collect personal information from children under 13. If you become aware that a child has provided us with personal information, please contact us so we can delete such information.</p>

        <h2 class="text-2xl font-bold mt-12 mb-6">9. Changes to This Policy</h2>
        
        <p class="mb-6">We may update this privacy policy from time to time. We will:</p>
        <ul class="mb-8">
          <li>• Post the updated policy on this page</li>
          <li>• Update the "Last updated" date</li>
          <li>• Notify you of significant changes via email or site notification</li>
          <li>• Provide 30 days notice for material changes</li>
        </ul>

        <h2 class="text-2xl font-bold mt-12 mb-6">10. Contact Us</h2>
        
        <div class="bg-gray-50 p-6 rounded-lg">
          <p class="mb-4">If you have any questions about this Privacy Policy or our data practices, please contact us:</p>
          
          <div class="space-y-2">
            <p><strong>Email:</strong> privacy@nextblog.dev</p>
            <p><strong>Address:</strong> 123 Developer Street, San Francisco, CA 94107</p>
            <p><strong>Phone:</strong> +1 (555) 123-4567</p>
          </div>
          
          <p class="mt-4 text-sm text-gray-600">
            For EU residents: You also have the right to lodge a complaint with your local supervisory authority.
          </p>
        </div>
      </div>
    `,
        excerpt: "Comprehensive privacy policy outlining how NextBlog collects, uses, and protects your personal information. Learn about your rights and our data practices.",
        featuredImage: "https://images.unsplash.com/photo-1555421689-d68471e189f2?w=1200&h=600&fit=crop",
        status: "published" as const,
        publishedAt: new Date('2024-01-01T00:00:00Z').toISOString(),
        scheduledAt: null,
        seoId: "seo_page_003",
        pageType: "legal",
        customData: null,
        createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
        updatedAt: new Date('2024-03-01T00:00:00Z').toISOString(),
    },
];

export const pageSeoData = [
    {
        id: "seo_page_001",
        metaTitle: "About NextBlog - Empowering Developers with Quality Content",
        metaDescription: "Learn about NextBlog's mission to empower developers with high-quality tutorials, insights, and best practices. Discover our story, values, and community.",
        ogImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=630&fit=crop",
        ogTitle: "About NextBlog - Empowering Developers",
        ogDescription: "High-quality content and tutorials for developers. Join our community.",
        twitterCard: "summary_large_image",
        canonicalUrl: "/about",
        keywords: "about nextblog, developer community, programming tutorials, web development content",
        noIndex: false,
        noFollow: false,
        schema: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "name": "About NextBlog",
            "description": "Learn about NextBlog's mission to empower developers with high-quality content, tutorials, and insights.",
            "url": "https://nextblog.dev/about"
        }),
        createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
        updatedAt: new Date('2024-01-01T00:00:00Z').toISOString(),
    },
    {
        id: "seo_page_002",
        metaTitle: "Contact NextBlog - Get in Touch with Our Team",
        metaDescription: "Contact NextBlog for questions, partnerships, technical support, or collaboration opportunities. Multiple contact methods with quick response times.",
        ogImage: "https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1200&h=630&fit=crop",
        ogTitle: "Contact NextBlog - Get in Touch",
        ogDescription: "Contact us for questions, partnerships, or technical support",
        twitterCard: "summary_large_image",
        canonicalUrl: "/contact",
        keywords: "contact nextblog, support, partnerships, collaboration, technical help",
        noIndex: false,
        noFollow: false,
        schema: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Contact NextBlog",
            "description": "Get in touch with NextBlog for questions, partnerships, or technical support.",
            "url": "https://nextblog.dev/contact"
        }),
        createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
        updatedAt: new Date('2024-01-01T00:00:00Z').toISOString(),
    },
    {
        id: "seo_page_003",
        metaTitle: "Privacy Policy - NextBlog Data Protection and Privacy",
        metaDescription: "NextBlog privacy policy explaining how we collect, use, and protect your personal information. Learn about your data rights and our privacy practices.",
        ogImage: "https://images.unsplash.com/photo-1555421689-d68471e189f2?w=1200&h=630&fit=crop",
        ogTitle: "NextBlog Privacy Policy",
        ogDescription: "How we protect your privacy and handle your data",
        twitterCard: "summary_large_image",
        canonicalUrl: "/privacy",
        keywords: "privacy policy, data protection, gdpr, personal information, data rights",
        noIndex: false,
        noFollow: false,
        schema: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Privacy Policy",
            "description": "NextBlog privacy policy outlining data collection, usage, and protection practices.",
            "url": "https://nextblog.dev/privacy"
        }),
        createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
        updatedAt: new Date('2024-03-01T00:00:00Z').toISOString(),
    },
];