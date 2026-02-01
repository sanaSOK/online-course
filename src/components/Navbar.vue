<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}
</script>

<template>
  <nav class="navbar">
    <div class="container navbar-content">
      <!-- Logo -->
      <RouterLink to="/" class="logo">
        <div class="logo-icon">
          <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="40" height="40" rx="10" fill="url(#gradient)"/>
            <path d="M12 28V14L20 10L28 14V28L20 32L12 28Z" stroke="white" stroke-width="2" fill="none"/>
            <path d="M12 14L20 18L28 14" stroke="white" stroke-width="2"/>
            <path d="M20 18V32" stroke="white" stroke-width="2"/>
            <circle cx="20" cy="18" r="2" fill="white"/>
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                <stop stop-color="#6366f1"/>
                <stop offset="1" stop-color="#a855f7"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <span class="logo-text">LearnHub</span>
      </RouterLink>

      <!-- Desktop Navigation -->
      <div class="nav-links">
        <RouterLink 
          to="/" 
          class="nav-link"
          :class="{ active: route.path === '/' }"
        >
          Home
        </RouterLink>
        <RouterLink 
          to="/courses" 
          class="nav-link"
          :class="{ active: route.path === '/courses' }"
        >
          Courses
        </RouterLink>
        <RouterLink 
          to="/about" 
          class="nav-link"
          :class="{ active: route.path === '/about' }"
        >
          About
        </RouterLink>
      </div>

      <!-- Auth Buttons -->
      <div class="nav-actions">
        <RouterLink to="/login" class="btn btn-ghost">
          Sign In
        </RouterLink>
        <RouterLink to="/signup" class="btn btn-primary">
          Get Started
        </RouterLink>
      </div>

      <!-- Mobile Menu Button -->
      <button class="mobile-menu-btn" @click="toggleMenu" aria-label="Toggle menu">
        <span :class="{ open: isMenuOpen }"></span>
        <span :class="{ open: isMenuOpen }"></span>
        <span :class="{ open: isMenuOpen }"></span>
      </button>
    </div>

    <!-- Mobile Menu -->
    <div class="mobile-menu" :class="{ open: isMenuOpen }">
      <RouterLink to="/" class="mobile-link" @click="isMenuOpen = false">Home</RouterLink>
      <RouterLink to="/courses" class="mobile-link" @click="isMenuOpen = false">Courses</RouterLink>
      <RouterLink to="/about" class="mobile-link" @click="isMenuOpen = false">About</RouterLink>
      <div class="mobile-actions">
        <RouterLink to="/login" class="btn btn-secondary" @click="isMenuOpen = false">Sign In</RouterLink>
        <RouterLink to="/signup" class="btn btn-primary" @click="isMenuOpen = false">Get Started</RouterLink>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-color);
  z-index: 1000;
}

.navbar-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.logo-icon {
  width: 40px;
  height: 40px;
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 800;
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-links {
  display: flex;
  gap: 2.5rem;
}

.nav-link {
  font-weight: 500;
  color: var(--text-secondary);
  transition: color var(--transition-fast);
  position: relative;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--gradient-primary);
  transition: width var(--transition-normal);
  border-radius: 2px;
}

.nav-link:hover,
.nav-link.active {
  color: var(--primary-color);
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.mobile-menu-btn {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  padding: 10px;
  cursor: pointer;
}

.mobile-menu-btn span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--text-primary);
  transition: all var(--transition-normal);
}

.mobile-menu-btn span.open:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.mobile-menu-btn span.open:nth-child(2) {
  opacity: 0;
}

.mobile-menu-btn span.open:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

.mobile-menu {
  display: none;
  position: absolute;
  top: 80px;
  left: 0;
  right: 0;
  background: white;
  border-bottom: 1px solid var(--border-color);
  padding: 1.5rem;
  flex-direction: column;
  gap: 1rem;
}

.mobile-menu.open {
  display: flex;
}

.mobile-link {
  padding: 0.75rem 1rem;
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.mobile-link:hover {
  background: var(--bg-tertiary);
  color: var(--primary-color);
}

.mobile-actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-color);
}

@media (max-width: 768px) {
  .nav-links,
  .nav-actions {
    display: none;
  }

  .mobile-menu-btn {
    display: flex;
  }
}
</style>
