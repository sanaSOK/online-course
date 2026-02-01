<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const team = ref([
  {
    name: 'Sarah Johnson',
    role: 'CEO & Founder',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
    bio: 'Former Google engineer with 15+ years in EdTech'
  },
  {
    name: 'Michael Chen',
    role: 'Head of Curriculum',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    bio: 'PhD in Computer Science, Stanford University'
  },
  {
    name: 'Emily Davis',
    role: 'Head of Design',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
    bio: 'Award-winning UX designer from Apple'
  },
  {
    name: 'James Wilson',
    role: 'CTO',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
    bio: 'Built platforms serving millions of users'
  }
])

const values = ref([
  {
    icon: '🎯',
    title: 'Quality First',
    description: 'We maintain the highest standards in course content, ensuring every lesson provides real value.'
  },
  {
    icon: '🌍',
    title: 'Accessible Education',
    description: 'We believe quality education should be available to everyone, regardless of their background.'
  },
  {
    icon: '🚀',
    title: 'Innovation',
    description: 'We constantly evolve our platform and teaching methods to provide the best learning experience.'
  },
  {
    icon: '🤝',
    title: 'Community',
    description: 'We foster a supportive community where learners can grow together and help each other.'
  }
])
</script>

<template>
  <div class="about-page">
    <!-- Hero Section -->
    <section class="about-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">Transforming Lives Through <span class="gradient-text">Education</span></h1>
          <p class="hero-subtitle">
            We're on a mission to make quality education accessible to everyone, everywhere. 
            Learn from the best instructors and join a global community of learners.
          </p>
        </div>
      </div>
    </section>

    <!-- Story Section -->
    <section class="story-section section">
      <div class="container">
        <div class="story-grid">
          <div class="story-image">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=800&fit=crop" alt="Team collaboration" />
            <div class="story-card">
              <div class="story-stat">
                <span class="stat-number">2019</span>
                <span class="stat-label">Founded</span>
              </div>
            </div>
          </div>
          <div class="story-content">
            <h2 class="section-title">Our Story</h2>
            <p>
              LearnHub was born from a simple idea: everyone deserves access to world-class education. 
              Founded in 2019 by a team of passionate educators and technologists, we set out to create 
              a platform that would break down barriers to learning.
            </p>
            <p>
              What started as a small collection of coding courses has grown into a comprehensive 
              learning platform with over 5,000 courses across dozens of categories. Today, we're 
              proud to serve millions of learners from 100+ countries.
            </p>
            <p>
              Our commitment remains the same: to provide the highest quality educational content, 
              taught by experts who are passionate about sharing their knowledge.
            </p>
            <div class="story-stats">
              <div class="stat-item">
                <span class="stat-value">5M+</span>
                <span class="stat-desc">Students Worldwide</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">5000+</span>
                <span class="stat-desc">Quality Courses</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">100+</span>
                <span class="stat-desc">Countries</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="values-section section">
      <div class="container">
        <div class="section-header center">
          <h2 class="section-title">Our Values</h2>
          <p class="section-subtitle">The principles that guide everything we do</p>
        </div>
        <div class="values-grid">
          <div class="value-card" v-for="value in values" :key="value.title">
            <div class="value-icon">{{ value.icon }}</div>
            <h3 class="value-title">{{ value.title }}</h3>
            <p class="value-desc">{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="team-section section">
      <div class="container">
        <div class="section-header center">
          <h2 class="section-title">Meet Our Team</h2>
          <p class="section-subtitle">The passionate people behind LearnHub</p>
        </div>
        <div class="team-grid">
          <div class="team-card" v-for="member in team" :key="member.name">
            <div class="member-image">
              <img :src="member.image" :alt="member.name" />
            </div>
            <div class="member-info">
              <h3 class="member-name">{{ member.name }}</h3>
              <p class="member-role">{{ member.role }}</p>
              <p class="member-bio">{{ member.bio }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="about-cta section">
      <div class="container">
        <div class="cta-card">
          <h2>Join Our Learning Community</h2>
          <p>Start your journey today and unlock your full potential</p>
          <div class="cta-actions">
            <RouterLink to="/signup" class="btn btn-primary btn-lg">Get Started Free</RouterLink>
            <RouterLink to="/courses" class="btn btn-secondary btn-lg">Browse Courses</RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-hero {
  background: var(--gradient-primary);
  padding: 6rem 0;
  text-align: center;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: 3rem;
  font-weight: 800;
  color: white;
  line-height: 1.2;
  margin-bottom: 1.5rem;
}

.gradient-text {
  background: linear-gradient(to right, #fbbf24, #f59e0b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.8;
}

/* Story Section */
.story-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 4rem;
  align-items: center;
}

.story-image {
  position: relative;
}

.story-image img {
  width: 100%;
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-2xl);
}

.story-card {
  position: absolute;
  bottom: -30px;
  right: -30px;
  background: white;
  padding: 1.5rem 2rem;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
}

.story-stat {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--primary-color);
}

.stat-label {
  font-size: 0.875rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.story-content p {
  color: var(--text-secondary);
  line-height: 1.8;
  margin-bottom: 1.5rem;
}

.story-stats {
  display: flex;
  gap: 2.5rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border-color);
}

.stat-item {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 2rem;
  font-weight: 800;
  color: var(--primary-color);
}

.stat-desc {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

/* Values Section */
.values-section {
  background: var(--bg-tertiary);
}

.section-header.center {
  text-align: center;
  margin-bottom: 3rem;
}

.section-header.center .section-subtitle {
  margin: 0 auto;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.value-card {
  background: white;
  padding: 2.5rem;
  border-radius: var(--radius-xl);
  text-align: center;
  box-shadow: var(--shadow-md);
  transition: all var(--transition-normal);
}

.value-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-xl);
}

.value-icon {
  font-size: 3rem;
  margin-bottom: 1.25rem;
}

.value-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.75rem;
}

.value-desc {
  color: var(--text-secondary);
  line-height: 1.7;
}

/* Team Section */
.team-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.team-card {
  background: white;
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  transition: all var(--transition-normal);
}

.team-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-xl);
}

.member-image img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.member-info {
  padding: 1.5rem;
  text-align: center;
}

.member-name {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.member-role {
  font-size: 0.875rem;
  color: var(--primary-color);
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.member-bio {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

/* CTA Section */
.about-cta {
  background: var(--bg-secondary);
}

.cta-card {
  background: var(--gradient-primary);
  border-radius: var(--radius-2xl);
  padding: 5rem;
  text-align: center;
}

.cta-card h2 {
  font-size: 2.5rem;
  font-weight: 800;
  color: white;
  margin-bottom: 1rem;
}

.cta-card p {
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
}

.cta-actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.cta-actions .btn-primary {
  background: white;
  color: var(--primary-color);
}

.cta-actions .btn-secondary {
  background: transparent;
  border-color: white;
  color: white;
}

.cta-actions .btn-secondary:hover {
  background: white;
  color: var(--primary-color);
}

@media (max-width: 1024px) {
  .story-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .story-card {
    bottom: -20px;
    right: auto;
    left: 50%;
    transform: translateX(-50%);
  }

  .values-grid,
  .team-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .hero-title {
    font-size: 2rem;
  }

  .values-grid,
  .team-grid {
    grid-template-columns: 1fr;
  }

  .story-stats {
    flex-wrap: wrap;
    gap: 1.5rem;
  }

  .cta-card {
    padding: 3rem 1.5rem;
  }

  .cta-card h2 {
    font-size: 1.75rem;
  }

  .cta-actions {
    flex-direction: column;
  }
}
</style>
