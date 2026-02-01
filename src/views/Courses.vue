<script setup>
import { ref, computed } from 'vue'
import CourseCard from '../components/CourseCard.vue'

const searchQuery = ref('')
const selectedCategory = ref('All')
const selectedLevel = ref('All')
const sortBy = ref('popular')

const categories = ['All', 'Web Development', 'Data Science', 'Mobile Development', 'UI/UX Design', 'Business', 'Marketing']
const levels = ['All', 'Beginner', 'Intermediate', 'Advanced']

const courses = ref([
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
    category: 'UI/UX Design',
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
  },
  {
    id: 5,
    title: 'iOS & Swift - Complete Mobile Development',
    category: 'Mobile Development',
    instructor: 'Alex Martinez',
    instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop',
    price: 84.99,
    originalPrice: 189.99,
    rating: 4.8,
    students: 21340,
    duration: '56 hours',
    level: 'Intermediate'
  },
  {
    id: 6,
    title: 'Digital Marketing Strategy Masterclass',
    category: 'Marketing',
    instructor: 'Jessica Brown',
    instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop',
    price: 69.99,
    originalPrice: 149.99,
    rating: 4.6,
    students: 15870,
    duration: '38 hours',
    level: 'Beginner'
  },
  {
    id: 7,
    title: 'Python for Data Analysis & Visualization',
    category: 'Data Science',
    instructor: 'David Kim',
    instructorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&h=500&fit=crop',
    price: 74.99,
    originalPrice: 169.99,
    rating: 4.7,
    students: 24560,
    duration: '44 hours',
    level: 'Beginner'
  },
  {
    id: 8,
    title: 'Business Strategy & Entrepreneurship',
    category: 'Business',
    instructor: 'Robert Taylor',
    instructorAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=500&fit=crop',
    price: 89.99,
    originalPrice: 199.99,
    rating: 4.8,
    students: 18920,
    duration: '32 hours',
    level: 'Intermediate'
  }
])

const filteredCourses = computed(() => {
  let result = [...courses.value]

  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(course => 
      course.title.toLowerCase().includes(query) ||
      course.category.toLowerCase().includes(query) ||
      course.instructor.toLowerCase().includes(query)
    )
  }

  // Filter by category
  if (selectedCategory.value !== 'All') {
    result = result.filter(course => course.category === selectedCategory.value)
  }

  // Filter by level
  if (selectedLevel.value !== 'All') {
    result = result.filter(course => course.level === selectedLevel.value)
  }

  // Sort
  switch (sortBy.value) {
    case 'popular':
      result.sort((a, b) => b.students - a.students)
      break
    case 'rating':
      result.sort((a, b) => b.rating - a.rating)
      break
    case 'price-low':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price-high':
      result.sort((a, b) => b.price - a.price)
      break
    case 'newest':
      result.sort((a, b) => b.id - a.id)
      break
  }

  return result
})
</script>

<template>
  <div class="courses-page">
    <!-- Header -->
    <section class="page-header">
      <div class="container">
        <h1 class="page-title">Explore Our Courses</h1>
        <p class="page-subtitle">Discover thousands of courses taught by expert instructors</p>
      </div>
    </section>

    <!-- Filters Section -->
    <section class="filters-section">
      <div class="container">
        <div class="filters-wrapper">
          <!-- Search -->
          <div class="search-box">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input 
              type="text" 
              v-model="searchQuery" 
              placeholder="Search courses..."
              class="search-input"
            />
          </div>

          <!-- Category Filter -->
          <div class="filter-group">
            <label class="filter-label">Category</label>
            <select v-model="selectedCategory" class="filter-select">
              <option v-for="category in categories" :key="category" :value="category">
                {{ category }}
              </option>
            </select>
          </div>

          <!-- Level Filter -->
          <div class="filter-group">
            <label class="filter-label">Level</label>
            <select v-model="selectedLevel" class="filter-select">
              <option v-for="level in levels" :key="level" :value="level">
                {{ level }}
              </option>
            </select>
          </div>

          <!-- Sort -->
          <div class="filter-group">
            <label class="filter-label">Sort By</label>
            <select v-model="sortBy" class="filter-select">
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>
    </section>

    <!-- Results -->
    <section class="results-section section">
      <div class="container">
        <div class="results-header">
          <p class="results-count">
            <strong>{{ filteredCourses.length }}</strong> courses found
          </p>
        </div>

        <div class="courses-grid" v-if="filteredCourses.length > 0">
          <CourseCard 
            v-for="course in filteredCourses" 
            :key="course.id" 
            :course="course" 
          />
        </div>

        <div class="no-results" v-else>
          <div class="no-results-icon">📚</div>
          <h3>No courses found</h3>
          <p>Try adjusting your search or filters to find what you're looking for</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-header {
  background: var(--gradient-primary);
  padding: 4rem 0;
  text-align: center;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: white;
  margin-bottom: 0.75rem;
}

.page-subtitle {
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.9);
}

.filters-section {
  background: white;
  border-bottom: 1px solid var(--border-color);
  padding: 1.5rem 0;
  position: sticky;
  top: 80px;
  z-index: 100;
}

.filters-wrapper {
  display: flex;
  gap: 1.5rem;
  align-items: flex-end;
  flex-wrap: wrap;
}

.search-box {
  flex: 1;
  min-width: 250px;
  position: relative;
}

.search-box svg {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-light);
}

.search-input {
  width: 100%;
  padding: 0.875rem 1rem 0.875rem 3rem;
  font-size: 1rem;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-lg);
  background: var(--bg-secondary);
  transition: all var(--transition-fast);
}

.search-input:focus {
  outline: none;
  border-color: var(--primary-color);
  background: white;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.filter-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.filter-select {
  padding: 0.75rem 2.5rem 0.75rem 1rem;
  font-size: 0.875rem;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-lg);
  background: white url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e") no-repeat right 0.75rem center/1.25rem;
  appearance: none;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.filter-select:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.results-header {
  margin-bottom: 2rem;
}

.results-count {
  color: var(--text-secondary);
}

.courses-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.no-results {
  text-align: center;
  padding: 4rem 2rem;
}

.no-results-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.no-results h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.no-results p {
  color: var(--text-secondary);
}

@media (max-width: 1200px) {
  .courses-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 1024px) {
  .courses-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .filters-wrapper {
    flex-direction: column;
    align-items: stretch;
  }

  .search-box {
    min-width: 100%;
  }

  .filter-group {
    width: 100%;
  }

  .filter-select {
    width: 100%;
  }

  .courses-grid {
    grid-template-columns: 1fr;
  }
}
</style>
