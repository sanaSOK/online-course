<script setup>
import { ref } from 'vue'
import { useRoute, RouterLink } from 'vue-router'

const route = useRoute()
const activeTab = ref('overview')

const course = ref({
  id: 1,
  title: 'Complete Web Development Bootcamp 2026',
  subtitle: 'Become a full-stack web developer with just ONE course. HTML, CSS, JavaScript, Node, React, MongoDB, and more!',
  category: 'Web Development',
  instructor: {
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    title: 'Senior Software Engineer at Google',
    students: 125000,
    courses: 12,
    rating: 4.9
  },
  image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=600&fit=crop',
  price: 89.99,
  originalPrice: 199.99,
  rating: 4.9,
  ratingsCount: 45230,
  students: 125340,
  duration: '52 hours',
  lectures: 384,
  level: 'Beginner',
  language: 'English',
  lastUpdated: 'January 2026',
  highlights: [
    'Build 25+ real-world projects',
    'Learn HTML5, CSS3, JavaScript ES6+',
    'Master React, Node.js, MongoDB',
    'Deploy apps to the cloud',
    'Build RESTful APIs',
    'Job interview preparation'
  ],
  description: `<p>Welcome to the Complete Web Development Bootcamp, the most comprehensive and beginner-friendly course for learning web development. Whether you're a complete beginner or an experienced programmer looking to expand your skills, this course will take you from zero to a confident web developer.</p>
  
  <p>Throughout this course, you'll learn:</p>
  <ul>
    <li><strong>Frontend Development:</strong> HTML5, CSS3, Flexbox, Grid, Animations, Responsive Design</li>
    <li><strong>JavaScript:</strong> ES6+, DOM Manipulation, Async/Await, Fetch API</li>
    <li><strong>React:</strong> Components, Hooks, State Management, React Router</li>
    <li><strong>Backend Development:</strong> Node.js, Express, RESTful APIs</li>
    <li><strong>Databases:</strong> MongoDB, Mongoose, SQL basics</li>
    <li><strong>Authentication:</strong> JWT, OAuth, Session management</li>
    <li><strong>Deployment:</strong> Git, GitHub, Heroku, AWS, Vercel</li>
  </ul>
  
  <p>By the end of this course, you'll have a portfolio of 25+ projects and the skills to build any web application you can imagine!</p>`,
  requirements: [
    'No programming experience needed',
    'A computer with internet access',
    'Eagerness to learn and build projects'
  ],
  curriculum: [
    {
      title: 'Getting Started',
      lectures: 12,
      duration: '1h 45m',
      expanded: true,
      items: [
        { title: 'Course Introduction', duration: '5:30', preview: true },
        { title: 'How the Web Works', duration: '12:45', preview: true },
        { title: 'Setting Up Your Development Environment', duration: '15:20', preview: false },
        { title: 'Your First HTML Page', duration: '18:30', preview: false }
      ]
    },
    {
      title: 'HTML5 Fundamentals',
      lectures: 28,
      duration: '4h 30m',
      expanded: false,
      items: []
    },
    {
      title: 'CSS3 & Modern Styling',
      lectures: 42,
      duration: '8h 15m',
      expanded: false,
      items: []
    },
    {
      title: 'JavaScript Deep Dive',
      lectures: 65,
      duration: '12h 45m',
      expanded: false,
      items: []
    },
    {
      title: 'React.js from Scratch',
      lectures: 58,
      duration: '10h 30m',
      expanded: false,
      items: []
    },
    {
      title: 'Backend with Node.js',
      lectures: 45,
      duration: '8h 20m',
      expanded: false,
      items: []
    },
    {
      title: 'Final Projects & Deployment',
      lectures: 32,
      duration: '6h 15m',
      expanded: false,
      items: []
    }
  ],
  reviews: [
    {
      name: 'Alex Thompson',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      rating: 5,
      date: '2 weeks ago',
      content: 'This is by far the best web development course I have ever taken. Sarah explains everything so clearly and the projects are incredibly practical. I went from knowing nothing to landing my first developer job!'
    },
    {
      name: 'Maria Garcia',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      rating: 5,
      date: '1 month ago',
      content: 'Absolutely fantastic course! The curriculum is well-structured and covers everything you need to become a full-stack developer. Highly recommended!'
    },
    {
      name: 'David Kim',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
      rating: 4,
      date: '1 month ago',
      content: 'Great course overall. The React section was particularly helpful. Would have liked more advanced topics but perfect for beginners.'
    }
  ]
})

const toggleSection = (index) => {
  course.value.curriculum[index].expanded = !course.value.curriculum[index].expanded
}
</script>

<template>
  <div class="course-detail">
    <!-- Hero Section -->
    <section class="course-hero">
      <div class="container">
        <div class="hero-content">
          <div class="breadcrumb">
            <RouterLink to="/">Home</RouterLink>
            <span>/</span>
            <RouterLink to="/courses">Courses</RouterLink>
            <span>/</span>
            <span>{{ course.category }}</span>
          </div>
          <h1 class="course-title">{{ course.title }}</h1>
          <p class="course-subtitle">{{ course.subtitle }}</p>
          
          <div class="course-meta">
            <div class="meta-item rating">
              <span class="rating-value">{{ course.rating }}</span>
              <div class="stars">
                <svg v-for="i in 5" :key="i" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              </div>
              <span class="ratings-count">({{ course.ratingsCount.toLocaleString() }} ratings)</span>
            </div>
            <div class="meta-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              <span>{{ course.students.toLocaleString() }} students</span>
            </div>
            <div class="meta-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <span>{{ course.duration }} total</span>
            </div>
            <div class="meta-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <line x1="3" y1="9" x2="21" y2="9"/>
                <line x1="9" y1="21" x2="9" y2="9"/>
              </svg>
              <span>{{ course.level }}</span>
            </div>
          </div>

          <div class="instructor-preview">
            <img :src="course.instructor.avatar" :alt="course.instructor.name" />
            <span>Created by <strong>{{ course.instructor.name }}</strong></span>
          </div>

          <p class="last-updated">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            Last updated {{ course.lastUpdated }}
          </p>
        </div>
      </div>
    </section>

    <!-- Main Content -->
    <section class="course-content">
      <div class="container">
        <div class="content-grid">
          <!-- Left Column -->
          <div class="content-main">
            <!-- Tabs -->
            <div class="tabs">
              <button 
                class="tab" 
                :class="{ active: activeTab === 'overview' }"
                @click="activeTab = 'overview'"
              >
                Overview
              </button>
              <button 
                class="tab" 
                :class="{ active: activeTab === 'curriculum' }"
                @click="activeTab = 'curriculum'"
              >
                Curriculum
              </button>
              <button 
                class="tab" 
                :class="{ active: activeTab === 'instructor' }"
                @click="activeTab = 'instructor'"
              >
                Instructor
              </button>
              <button 
                class="tab" 
                :class="{ active: activeTab === 'reviews' }"
                @click="activeTab = 'reviews'"
              >
                Reviews
              </button>
            </div>

            <!-- Tab Content -->
            <div class="tab-content">
              <!-- Overview Tab -->
              <div v-if="activeTab === 'overview'" class="overview-tab">
                <div class="highlights-box">
                  <h3>What you'll learn</h3>
                  <div class="highlights-grid">
                    <div class="highlight-item" v-for="highlight in course.highlights" :key="highlight">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      <span>{{ highlight }}</span>
                    </div>
                  </div>
                </div>

                <div class="description-box">
                  <h3>Description</h3>
                  <div class="description-content" v-html="course.description"></div>
                </div>

                <div class="requirements-box">
                  <h3>Requirements</h3>
                  <ul>
                    <li v-for="req in course.requirements" :key="req">{{ req }}</li>
                  </ul>
                </div>
              </div>

              <!-- Curriculum Tab -->
              <div v-if="activeTab === 'curriculum'" class="curriculum-tab">
                <div class="curriculum-header">
                  <p>{{ course.curriculum.length }} sections • {{ course.lectures }} lectures • {{ course.duration }} total length</p>
                </div>
                <div class="curriculum-sections">
                  <div 
                    class="curriculum-section" 
                    v-for="(section, index) in course.curriculum" 
                    :key="index"
                    :class="{ expanded: section.expanded }"
                  >
                    <button class="section-header" @click="toggleSection(index)">
                      <div class="section-info">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <polyline :points="section.expanded ? '6 9 12 15 18 9' : '9 18 15 12 9 6'"/>
                        </svg>
                        <span class="section-title">{{ section.title }}</span>
                      </div>
                      <span class="section-meta">{{ section.lectures }} lectures • {{ section.duration }}</span>
                    </button>
                    <div class="section-content" v-if="section.expanded && section.items.length">
                      <div class="lecture-item" v-for="item in section.items" :key="item.title">
                        <div class="lecture-info">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="5 3 19 12 5 21 5 3"/>
                          </svg>
                          <span>{{ item.title }}</span>
                          <span v-if="item.preview" class="preview-badge">Preview</span>
                        </div>
                        <span class="lecture-duration">{{ item.duration }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Instructor Tab -->
              <div v-if="activeTab === 'instructor'" class="instructor-tab">
                <div class="instructor-card">
                  <img :src="course.instructor.avatar" :alt="course.instructor.name" class="instructor-avatar" />
                  <div class="instructor-info">
                    <h3>{{ course.instructor.name }}</h3>
                    <p class="instructor-title">{{ course.instructor.title }}</p>
                    <div class="instructor-stats">
                      <div class="stat">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                        </svg>
                        <span>{{ course.instructor.rating }} Rating</span>
                      </div>
                      <div class="stat">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                          <circle cx="9" cy="7" r="4"/>
                        </svg>
                        <span>{{ course.instructor.students.toLocaleString() }} Students</span>
                      </div>
                      <div class="stat">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <polygon points="12 2 2 7 12 12 22 7 12 2"/>
                          <polyline points="2 17 12 22 22 17"/>
                          <polyline points="2 12 12 17 22 12"/>
                        </svg>
                        <span>{{ course.instructor.courses }} Courses</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Reviews Tab -->
              <div v-if="activeTab === 'reviews'" class="reviews-tab">
                <div class="reviews-summary">
                  <div class="summary-score">
                    <span class="score-number">{{ course.rating }}</span>
                    <div class="score-stars">
                      <svg v-for="i in 5" :key="i" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                      </svg>
                    </div>
                    <span class="score-count">Course Rating</span>
                  </div>
                </div>

                <div class="reviews-list">
                  <div class="review-card" v-for="review in course.reviews" :key="review.name">
                    <div class="review-header">
                      <img :src="review.avatar" :alt="review.name" class="review-avatar" />
                      <div class="review-meta">
                        <h4>{{ review.name }}</h4>
                        <div class="review-info">
                          <div class="review-stars">
                            <svg v-for="i in review.rating" :key="i" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                            </svg>
                          </div>
                          <span class="review-date">{{ review.date }}</span>
                        </div>
                      </div>
                    </div>
                    <p class="review-content">{{ review.content }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="content-sidebar">
            <div class="course-card">
              <div class="card-preview">
                <img :src="course.image" :alt="course.title" />
                <button class="play-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3"/>
                  </svg>
                </button>
              </div>
              <div class="card-body">
                <div class="price-section">
                  <span class="current-price">${{ course.price }}</span>
                  <span class="original-price">${{ course.originalPrice }}</span>
                  <span class="discount">{{ Math.round((1 - course.price / course.originalPrice) * 100) }}% off</span>
                </div>
                <div class="cta-buttons">
                  <button class="btn btn-primary btn-block">Enroll Now</button>
                  <button class="btn btn-secondary btn-block">Add to Cart</button>
                </div>
                <p class="guarantee">30-Day Money-Back Guarantee</p>
                <div class="course-includes">
                  <h4>This course includes:</h4>
                  <ul>
                    <li>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polygon points="5 3 19 12 5 21 5 3"/>
                      </svg>
                      {{ course.duration }} on-demand video
                    </li>
                    <li>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14 2 14 8 20 8"/>
                      </svg>
                      {{ course.lectures }} lessons
                    </li>
                    <li>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="7 10 12 15 17 10"/>
                        <line x1="12" y1="15" x2="12" y2="3"/>
                      </svg>
                      Downloadable resources
                    </li>
                    <li>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
                        <line x1="12" y1="18" x2="12.01" y2="18"/>
                      </svg>
                      Access on mobile and TV
                    </li>
                    <li>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="2" y1="12" x2="22" y2="12"/>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                      </svg>
                      Full lifetime access
                    </li>
                    <li>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="8" r="7"/>
                        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                      </svg>
                      Certificate of completion
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.course-hero {
  background: var(--gradient-primary);
  padding: 3rem 0 4rem;
  color: white;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
  opacity: 0.9;
}

.breadcrumb a:hover {
  text-decoration: underline;
}

.course-title {
  font-size: 2.25rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 1rem;
  max-width: 700px;
}

.course-subtitle {
  font-size: 1.125rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  max-width: 700px;
  opacity: 0.95;
}

.course-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
}

.meta-item.rating {
  gap: 0.25rem;
}

.rating-value {
  font-weight: 700;
  color: var(--secondary-color);
}

.stars {
  display: flex;
  color: var(--secondary-color);
}

.ratings-count {
  margin-left: 0.25rem;
  opacity: 0.9;
}

.instructor-preview {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.instructor-preview img {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid white;
}

.last-updated {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  opacity: 0.9;
}

/* Content Section */
.course-content {
  padding: 3rem 0;
  background: var(--bg-secondary);
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 2rem;
  align-items: start;
}

/* Tabs */
.tabs {
  display: flex;
  gap: 0.5rem;
  padding: 0.5rem;
  background: white;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
  margin-bottom: 2rem;
}

.tab {
  flex: 1;
  padding: 1rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-secondary);
  background: transparent;
  border: none;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.tab:hover {
  color: var(--text-primary);
  background: var(--bg-tertiary);
}

.tab.active {
  color: white;
  background: var(--gradient-primary);
}

/* Tab Content */
.tab-content {
  background: white;
  border-radius: var(--radius-xl);
  padding: 2rem;
  box-shadow: var(--shadow-md);
}

/* Overview Tab */
.highlights-box,
.description-box,
.requirements-box {
  margin-bottom: 2rem;
}

.highlights-box h3,
.description-box h3,
.requirements-box h3 {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 1.25rem;
}

.highlights-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.highlight-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.highlight-item svg {
  flex-shrink: 0;
  color: var(--accent-green);
  margin-top: 0.125rem;
}

.description-content {
  color: var(--text-secondary);
  line-height: 1.8;
}

.description-content :deep(p) {
  margin-bottom: 1rem;
}

.description-content :deep(ul) {
  margin: 1rem 0;
  padding-left: 1.5rem;
}

.description-content :deep(li) {
  margin-bottom: 0.5rem;
}

.requirements-box ul {
  list-style: disc;
  padding-left: 1.5rem;
  color: var(--text-secondary);
}

.requirements-box li {
  margin-bottom: 0.5rem;
}

/* Curriculum Tab */
.curriculum-header {
  margin-bottom: 1.5rem;
  color: var(--text-secondary);
}

.curriculum-section {
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  margin-bottom: 0.5rem;
  overflow: hidden;
}

.section-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.25rem;
  background: var(--bg-tertiary);
  border: none;
  cursor: pointer;
  transition: background var(--transition-fast);
}

.section-header:hover {
  background: var(--bg-secondary);
}

.section-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.section-title {
  font-weight: 600;
  color: var(--text-primary);
}

.section-meta {
  font-size: 0.813rem;
  color: var(--text-secondary);
}

.section-content {
  border-top: 1px solid var(--border-color);
}

.lecture-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.875rem 1.25rem;
  border-bottom: 1px solid var(--border-color);
}

.lecture-item:last-child {
  border-bottom: none;
}

.lecture-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.lecture-info svg {
  color: var(--text-light);
}

.preview-badge {
  font-size: 0.75rem;
  color: var(--primary-color);
  font-weight: 600;
}

.lecture-duration {
  font-size: 0.813rem;
  color: var(--text-secondary);
}

/* Instructor Tab */
.instructor-card {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}

.instructor-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
}

.instructor-info h3 {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.instructor-title {
  color: var(--text-secondary);
  margin-bottom: 1rem;
}

.instructor-stats {
  display: flex;
  gap: 1.5rem;
}

.instructor-stats .stat {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.instructor-stats .stat svg {
  color: var(--secondary-color);
}

/* Reviews Tab */
.reviews-summary {
  display: flex;
  justify-content: center;
  padding: 2rem;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 2rem;
}

.summary-score {
  text-align: center;
}

.score-number {
  display: block;
  font-size: 4rem;
  font-weight: 800;
  color: var(--text-primary);
  line-height: 1;
}

.score-stars {
  display: flex;
  justify-content: center;
  gap: 0.25rem;
  color: var(--secondary-color);
  margin: 0.5rem 0;
}

.score-count {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.review-card {
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--border-color);
}

.review-card:last-child {
  border-bottom: none;
}

.review-header {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}

.review-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.review-meta h4 {
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.review-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.review-stars {
  display: flex;
  color: var(--secondary-color);
}

.review-date {
  font-size: 0.813rem;
  color: var(--text-light);
}

.review-content {
  color: var(--text-secondary);
  line-height: 1.7;
}

/* Sidebar */
.course-card {
  background: white;
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-xl);
  position: sticky;
  top: 100px;
}

.card-preview {
  position: relative;
}

.card-preview img {
  width: 100%;
  aspect-ratio: 16/9;
  object-fit: cover;
}

.play-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-color);
  cursor: pointer;
  box-shadow: var(--shadow-xl);
  transition: all var(--transition-normal);
}

.play-btn:hover {
  transform: translate(-50%, -50%) scale(1.1);
  background: var(--primary-color);
  color: white;
}

.card-body {
  padding: 1.5rem;
}

.price-section {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.current-price {
  font-size: 2rem;
  font-weight: 800;
  color: var(--text-primary);
}

.original-price {
  font-size: 1rem;
  color: var(--text-light);
  text-decoration: line-through;
}

.discount {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--accent-green);
  background: rgba(16, 185, 129, 0.1);
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-sm);
}

.cta-buttons {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.btn-block {
  width: 100%;
}

.guarantee {
  text-align: center;
  font-size: 0.813rem;
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
}

.course-includes h4 {
  font-size: 0.875rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.course-includes ul {
  list-style: none;
}

.course-includes li {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.course-includes svg {
  color: var(--text-light);
}

@media (max-width: 1024px) {
  .content-grid {
    grid-template-columns: 1fr;
  }

  .course-card {
    position: static;
  }

  .highlights-grid {
    grid-template-columns: 1fr;
  }

  .instructor-card {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .instructor-stats {
    justify-content: center;
    flex-wrap: wrap;
  }
}

@media (max-width: 640px) {
  .course-title {
    font-size: 1.75rem;
  }

  .tabs {
    flex-wrap: wrap;
  }

  .tab {
    flex: none;
    width: calc(50% - 0.25rem);
  }
}
</style>
