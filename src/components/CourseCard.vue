<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  course: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <RouterLink :to="`/course/${course.id}`" class="course-card">
    <div class="card-image">
      <img :src="course.image" :alt="course.title" />
      <div class="card-badge">
        <span class="badge" :class="course.level === 'Beginner' ? 'badge-success' : course.level === 'Intermediate' ? 'badge-warning' : 'badge-primary'">
          {{ course.level }}
        </span>
      </div>
      <div class="card-overlay">
        <button class="preview-btn">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3"/>
          </svg>
        </button>
      </div>
    </div>
    <div class="card-content">
      <div class="card-category">{{ course.category }}</div>
      <h3 class="card-title">{{ course.title }}</h3>
      <div class="card-meta">
        <div class="instructor">
          <img :src="course.instructorAvatar" :alt="course.instructor" class="instructor-avatar" />
          <span>{{ course.instructor }}</span>
        </div>
      </div>
      <div class="card-stats">
        <div class="stat">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
          <span>{{ course.duration }}</span>
        </div>
        <div class="stat">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          <span>{{ course.students.toLocaleString() }}</span>
        </div>
        <div class="stat rating-stat">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
          <span>{{ course.rating }}</span>
        </div>
      </div>
      <div class="card-footer">
        <div class="price">
          <span v-if="course.originalPrice" class="original-price">${{ course.originalPrice }}</span>
          <span class="current-price">${{ course.price }}</span>
        </div>
        <span class="enroll-text">Enroll Now →</span>
      </div>
    </div>
  </RouterLink>
</template>

<style scoped>
.course-card {
  display: block;
  background: var(--bg-primary);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  transition: all var(--transition-normal);
}

.course-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-2xl);
}

.card-image {
  position: relative;
  aspect-ratio: 16/10;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.course-card:hover .card-image img {
  transform: scale(1.1);
}

.card-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity var(--transition-normal);
}

.course-card:hover .card-overlay {
  opacity: 1;
}

.preview-btn {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-color);
  cursor: pointer;
  transform: scale(0.8);
  transition: transform var(--transition-normal);
}

.course-card:hover .preview-btn {
  transform: scale(1);
}

.preview-btn:hover {
  background: var(--primary-color);
  color: white;
}

.card-content {
  padding: 1.5rem;
}

.card-category {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--primary-color);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.5rem;
}

.card-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.4;
  margin-bottom: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-meta {
  margin-bottom: 1rem;
}

.instructor {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.instructor-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
}

.instructor span {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.card-stats {
  display: flex;
  gap: 1rem;
  padding: 1rem 0;
  border-top: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 1rem;
}

.stat {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.813rem;
  color: var(--text-secondary);
}

.stat svg {
  color: var(--text-light);
}

.rating-stat svg {
  color: var(--secondary-color);
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.original-price {
  font-size: 0.875rem;
  color: var(--text-light);
  text-decoration: line-through;
}

.current-price {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--primary-color);
}

.enroll-text {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--primary-color);
  opacity: 0;
  transform: translateX(-10px);
  transition: all var(--transition-normal);
}

.course-card:hover .enroll-text {
  opacity: 1;
  transform: translateX(0);
}
</style>
