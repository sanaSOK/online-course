<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const user = ref({
  name: 'John Doe',
  email: 'john@example.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop'
})

const enrolledCourses = ref([
  {
    id: 1,
    title: 'Complete Web Development Bootcamp 2026',
    instructor: 'Sarah Johnson',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop',
    progress: 65,
    totalLessons: 384,
    completedLessons: 250,
    lastAccessed: '2 hours ago'
  },
  {
    id: 2,
    title: 'Data Science & Machine Learning with Python',
    instructor: 'Michael Chen',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
    progress: 35,
    totalLessons: 280,
    completedLessons: 98,
    lastAccessed: 'Yesterday'
  },
  {
    id: 3,
    title: 'UI/UX Design Masterclass',
    instructor: 'Emily Davis',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop',
    progress: 10,
    totalLessons: 156,
    completedLessons: 16,
    lastAccessed: '3 days ago'
  }
])

const stats = ref([
  { label: 'Courses Enrolled', value: 5, icon: '📚' },
  { label: 'Completed', value: 2, icon: '🎓' },
  { label: 'Certificates', value: 2, icon: '🏆' },
  { label: 'Hours Learned', value: 127, icon: '⏱️' }
])

const achievements = ref([
  { name: 'Fast Learner', icon: '🚀', date: 'Jan 15, 2026' },
  { name: '7-Day Streak', icon: '🔥', date: 'Jan 10, 2026' },
  { name: 'First Course', icon: '🎯', date: 'Dec 28, 2025' }
])
</script>

<template>
  <div class="dashboard">
    <div class="container">
      <div class="dashboard-grid">
        <!-- Sidebar -->
        <aside class="dashboard-sidebar">
          <div class="user-card">
            <img :src="user.avatar" :alt="user.name" class="user-avatar" />
            <h3 class="user-name">{{ user.name }}</h3>
            <p class="user-email">{{ user.email }}</p>
            <button class="btn btn-secondary btn-sm">Edit Profile</button>
          </div>

          <nav class="sidebar-nav">
            <a href="#" class="nav-item active">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="7" height="7"/>
                <rect x="14" y="3" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/>
                <rect x="3" y="14" width="7" height="7"/>
              </svg>
              Dashboard
            </a>
            <a href="#" class="nav-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="12 2 2 7 12 12 22 7 12 2"/>
                <polyline points="2 17 12 22 22 17"/>
                <polyline points="2 12 12 17 22 12"/>
              </svg>
              My Courses
            </a>
            <a href="#" class="nav-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="8" r="7"/>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
              </svg>
              Certificates
            </a>
            <a href="#" class="nav-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              Wishlist
            </a>
            <a href="#" class="nav-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="3"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
              </svg>
              Settings
            </a>
          </nav>
        </aside>

        <!-- Main Content -->
        <main class="dashboard-main">
          <!-- Welcome Section -->
          <div class="welcome-section">
            <div class="welcome-text">
              <h1>Welcome back, {{ user.name.split(' ')[0] }}! 👋</h1>
              <p>Continue your learning journey and achieve your goals.</p>
            </div>
            <RouterLink to="/courses" class="btn btn-primary">
              Browse More Courses
            </RouterLink>
          </div>

          <!-- Stats Grid -->
          <div class="stats-grid">
            <div class="stat-card" v-for="stat in stats" :key="stat.label">
              <div class="stat-icon">{{ stat.icon }}</div>
              <div class="stat-info">
                <span class="stat-value">{{ stat.value }}</span>
                <span class="stat-label">{{ stat.label }}</span>
              </div>
            </div>
          </div>

          <!-- Continue Learning -->
          <section class="section-block">
            <div class="section-header">
              <h2>Continue Learning</h2>
              <a href="#" class="view-all">View All</a>
            </div>
            <div class="courses-list">
              <div class="course-progress-card" v-for="course in enrolledCourses" :key="course.id">
                <img :src="course.image" :alt="course.title" class="course-image" />
                <div class="course-info">
                  <h3 class="course-title">{{ course.title }}</h3>
                  <p class="course-instructor">By {{ course.instructor }}</p>
                  <div class="progress-info">
                    <div class="progress-bar">
                      <div class="progress-fill" :style="{ width: course.progress + '%' }"></div>
                    </div>
                    <span class="progress-text">{{ course.progress }}% complete</span>
                  </div>
                  <div class="course-meta">
                    <span>{{ course.completedLessons }}/{{ course.totalLessons }} lessons</span>
                    <span>Last accessed: {{ course.lastAccessed }}</span>
                  </div>
                </div>
                <RouterLink :to="`/course/${course.id}`" class="btn btn-primary btn-sm">
                  Continue
                </RouterLink>
              </div>
            </div>
          </section>

          <!-- Achievements -->
          <section class="section-block">
            <div class="section-header">
              <h2>Recent Achievements</h2>
              <a href="#" class="view-all">View All</a>
            </div>
            <div class="achievements-grid">
              <div class="achievement-card" v-for="achievement in achievements" :key="achievement.name">
                <div class="achievement-icon">{{ achievement.icon }}</div>
                <div class="achievement-info">
                  <h4>{{ achievement.name }}</h4>
                  <p>{{ achievement.date }}</p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard {
  padding: 2rem 0;
  min-height: calc(100vh - 80px);
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 2rem;
}

/* Sidebar */
.dashboard-sidebar {
  position: sticky;
  top: 100px;
  height: fit-content;
}

.user-card {
  background: white;
  border-radius: var(--radius-xl);
  padding: 2rem;
  text-align: center;
  box-shadow: var(--shadow-md);
  margin-bottom: 1.5rem;
}

.user-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid var(--primary-light);
  margin-bottom: 1rem;
}

.user-name {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.user-email {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-bottom: 1rem;
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

.sidebar-nav {
  background: white;
  border-radius: var(--radius-xl);
  padding: 1rem;
  box-shadow: var(--shadow-md);
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  border-radius: var(--radius-lg);
  color: var(--text-secondary);
  font-weight: 500;
  transition: all var(--transition-fast);
}

.nav-item:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}

.nav-item.active {
  background: var(--gradient-primary);
  color: white;
}

.nav-item svg {
  flex-shrink: 0;
}

/* Main Content */
.dashboard-main {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.welcome-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--gradient-primary);
  border-radius: var(--radius-xl);
  padding: 2rem;
  color: white;
}

.welcome-text h1 {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.welcome-text p {
  opacity: 0.9;
}

.welcome-section .btn-primary {
  background: white;
  color: var(--primary-color);
}

.welcome-section .btn-primary:hover {
  background: var(--bg-tertiary);
}

/* Stats */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.stat-card {
  background: white;
  border-radius: var(--radius-xl);
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: var(--shadow-md);
  transition: all var(--transition-normal);
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-xl);
}

.stat-icon {
  font-size: 2.5rem;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--text-primary);
}

.stat-label {
  font-size: 0.813rem;
  color: var(--text-secondary);
}

/* Section Blocks */
.section-block {
  background: white;
  border-radius: var(--radius-xl);
  padding: 1.5rem;
  box-shadow: var(--shadow-md);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.section-header h2 {
  font-size: 1.25rem;
  font-weight: 700;
}

.view-all {
  font-size: 0.875rem;
  color: var(--primary-color);
  font-weight: 600;
}

.view-all:hover {
  text-decoration: underline;
}

/* Course Progress Cards */
.courses-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.course-progress-card {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}

.course-progress-card:hover {
  border-color: var(--primary-color);
  box-shadow: var(--shadow-md);
}

.course-image {
  width: 160px;
  height: 90px;
  border-radius: var(--radius-md);
  object-fit: cover;
}

.course-info {
  flex: 1;
}

.course-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.course-instructor {
  font-size: 0.813rem;
  color: var(--text-secondary);
  margin-bottom: 0.75rem;
}

.progress-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
}

.progress-bar {
  flex: 1;
  height: 6px;
  background: var(--bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--gradient-primary);
  border-radius: var(--radius-full);
  transition: width var(--transition-slow);
}

.progress-text {
  font-size: 0.813rem;
  font-weight: 600;
  color: var(--primary-color);
  min-width: 90px;
}

.course-meta {
  display: flex;
  gap: 1.5rem;
  font-size: 0.75rem;
  color: var(--text-light);
}

/* Achievements */
.achievements-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.achievement-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}

.achievement-card:hover {
  background: var(--bg-tertiary);
}

.achievement-icon {
  font-size: 2rem;
}

.achievement-info h4 {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.125rem;
}

.achievement-info p {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .achievements-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 1024px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }

  .dashboard-sidebar {
    position: static;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
  }

  .user-card {
    margin-bottom: 0;
  }
}

@media (max-width: 768px) {
  .dashboard-sidebar {
    grid-template-columns: 1fr;
  }

  .welcome-section {
    flex-direction: column;
    text-align: center;
    gap: 1.5rem;
  }

  .stats-grid {
    grid-template-columns: 1fr 1fr;
  }

  .course-progress-card {
    flex-direction: column;
    text-align: center;
  }

  .course-image {
    width: 100%;
    height: 140px;
  }

  .course-meta {
    justify-content: center;
  }

  .achievements-grid {
    grid-template-columns: 1fr;
  }
}
</style>
