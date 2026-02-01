<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import CourseCard from '../components/CourseCard.vue'

const featuredCourses = ref([
  {
    id: 1,
    title: 'Complete Web Development Bootcamp 2026',
    category: 'Web Development',
    instructor: 'Sarah Johnson',
    instructorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=500&fit=crop',
    price: 89.99,
    originalPrice: 199.99,
    rating: 4.9,
    students: 45230,
    duration: '52 hours',
    level: 'Beginner'
  },
  {
    id: 2,
    title: 'Data Science & Machine Learning with Python',
    category: 'Data Science',
    instructor: 'Michael Chen',
    instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
    price: 94.99,
    originalPrice: 249.99,
    rating: 4.8,
    students: 32150,
    duration: '68 hours',
    level: 'Intermediate'
  },
  {
    id: 3,
    title: 'UI/UX Design Masterclass: From Beginner to Pro',
    category: 'Design',
    instructor: 'Emily Davis',
    instructorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop',
    price: 79.99,
    originalPrice: 179.99,
    rating: 4.9,
    students: 28760,
    duration: '42 hours',
    level: 'Beginner'
  },
  {
    id: 4,
    title: 'Advanced React & Next.js Development',
    category: 'Web Development',
    instructor: 'James Wilson',
    instructorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=500&fit=crop',
    price: 99.99,
    originalPrice: 229.99,
    rating: 4.7,
    students: 19430,
    duration: '48 hours',
    level: 'Advanced'
  }
])

const categories = ref([
  { name: 'Web Development', icon: '💻', count: 1250, color: '#6366f1' },
  { name: 'Data Science', icon: '📊', count: 890, color: '#10b981' },
  { name: 'Mobile Development', icon: '📱', count: 650, color: '#f59e0b' },
  { name: 'UI/UX Design', icon: '🎨', count: 780, color: '#ec4899' },
  { name: 'Cyber Security', icon: '🔒', count: 420, color: '#06b6d4' },
  { name: 'Cloud Computing', icon: '☁️', count: 560, color: '#8b5cf6' }
])

const stats = ref([
  { number: '50K+', label: 'Active Students' },
  { number: '1000+', label: 'Expert Instructors' },
  { number: '5000+', label: 'Quality Courses' },
  { number: '100+', label: 'Countries Reached' }
])

const testimonials = ref([
  {
    name: 'Alex Thompson',
    role: 'Software Developer at Google',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    content: 'LearnHub transformed my career. The courses are incredibly well-structured and the instructors are world-class. I went from a beginner to landing my dream job!',
    rating: 5
  },
  {
    name: 'Maria Garcia',
    role: 'Data Analyst at Microsoft',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    content: 'The data science program here is exceptional. Real-world projects and amazing community support helped me transition into tech seamlessly.',
    rating: 5
  },
  {
    name: 'David Kim',
    role: 'UX Designer at Apple',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
    content: 'Best investment I ever made. The design courses are comprehensive and current with industry standards. Highly recommend!',
    rating: 5
  }
])
</script>

<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-bg">
        <div class="hero-shape shape-1"></div>
        <div class="hero-shape shape-2"></div>
        <div class="hero-shape shape-3"></div>
      </div>
      <div class="container hero-content">
        <div class="hero-text">
          <span class="hero-badge">🎓 #1 Online Learning Platform</span>
          <h1 class="hero-title">
            Unlock Your <span class="gradient-text">Potential</span> With Expert-Led Courses
          </h1>
          <p class="hero-description">
            Join millions of learners worldwide. Master new skills, advance your career, 
            and achieve your goals with our industry-leading courses taught by experts.
          </p>
          <div class="hero-actions">
            <RouterLink to="/courses" class="btn btn-primary btn-lg">
              Explore Courses
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </RouterLink>
            <button class="btn btn-secondary btn-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
              Watch Demo
            </button>
          </div>
          <div class="hero-stats">
            <div class="hero-stat" v-for="stat in stats" :key="stat.label">
              <span class="stat-number">{{ stat.number }}</span>
              <span class="stat-label">{{ stat.label }}</span>
            </div>
          </div>
        </div>
        <div class="hero-image">
          <div class="hero-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop" 
              alt="Students learning" 
            />
            <div class="floating-card card-1">
              <div class="floating-icon">🎯</div>
              <div class="floating-text">
                <span class="floating-title">98%</span>
                <span class="floating-subtitle">Success Rate</span>
              </div>
            </div>
            <div class="floating-card card-2">
              <div class="floating-icon">⭐</div>
              <div class="floating-text">
                <span class="floating-title">4.9/5</span>
                <span class="floating-subtitle">Avg. Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="categories section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Explore Categories</h2>
          <p class="section-subtitle">Browse our wide range of courses across various domains</p>
        </div>
        <div class="categories-grid">
          <RouterLink 
            to="/courses" 
            class="category-card" 
            v-for="category in categories" 
            :key="category.name"
            :style="{ '--category-color': category.color }"
          >
            <div class="category-icon">{{ category.icon }}</div>
            <h3 class="category-name">{{ category.name }}</h3>
            <p class="category-count">{{ category.count }} Courses</p>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Featured Courses Section -->
    <section class="featured-courses section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">Featured Courses</h2>
            <p class="section-subtitle">Handpicked courses to get you started on your learning journey</p>
          </div>
          <RouterLink to="/courses" class="btn btn-secondary">
            View All Courses
          </RouterLink>
        </div>
        <div class="courses-grid">
          <CourseCard 
            v-for="course in featuredCourses" 
            :key="course.id" 
            :course="course" 
          />
        </div>
      </div>
    </section>

    <!-- Why Choose Us Section -->
    <section class="why-us section">
      <div class="container">
        <div class="section-header center">
          <h2 class="section-title">Why Choose LearnHub?</h2>
          <p class="section-subtitle">We're committed to providing the best learning experience</p>
        </div>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </div>
            <h3 class="feature-title">Expert Instructors</h3>
            <p class="feature-desc">Learn from industry professionals with years of real-world experience</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
            </div>
            <h3 class="feature-title">Learn Anywhere</h3>
            <p class="feature-desc">Access courses on any device, anytime, with our mobile-friendly platform</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
            </div>
            <h3 class="feature-title">Certificates</h3>
            <p class="feature-desc">Earn industry-recognized certificates to showcase your achievements</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <h3 class="feature-title">Community</h3>
            <p class="feature-desc">Join a global community of learners and grow together</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="testimonials section">
      <div class="container">
        <div class="section-header center">
          <h2 class="section-title">What Our Students Say</h2>
          <p class="section-subtitle">Success stories from our amazing community</p>
        </div>
        <div class="testimonials-grid">
          <div class="testimonial-card" v-for="testimonial in testimonials" :key="testimonial.name">
            <div class="testimonial-content">
              <div class="quote-icon">"</div>
              <p class="testimonial-text">{{ testimonial.content }}</p>
            </div>
            <div class="testimonial-author">
              <img :src="testimonial.avatar" :alt="testimonial.name" class="author-avatar" />
              <div class="author-info">
                <h4 class="author-name">{{ testimonial.name }}</h4>
                <p class="author-role">{{ testimonial.role }}</p>
              </div>
              <div class="testimonial-rating">
                <svg v-for="i in testimonial.rating" :key="i" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta section">
      <div class="container">
        <div class="cta-card">
          <div class="cta-content">
            <h2 class="cta-title">Ready to Start Your Learning Journey?</h2>
            <p class="cta-desc">Join thousands of students already learning on LearnHub. Start for free today!</p>
            <div class="cta-actions">
              <RouterLink to="/signup" class="btn btn-primary btn-lg">
                Get Started Free
              </RouterLink>
              <RouterLink to="/courses" class="btn btn-ghost btn-lg" style="color: white; border: 2px solid white;">
                Browse Courses
              </RouterLink>
            </div>
          </div>
          <div class="cta-decoration">
            <div class="cta-circle"></div>
            <div class="cta-circle"></div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero Section */
.hero {
  position: relative;
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  overflow: hidden;
  background: linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);
}

/* (styles omitted for brevity) */
</style>
