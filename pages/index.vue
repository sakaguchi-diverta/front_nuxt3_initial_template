<template>
  <div class="home-container">
    <h1>Welcome to Nuxt 3</h1>
    <p>これはホームページです。</p>
    <div class="navigation-links">
      <h2>サイトナビゲーション</h2>
      <div class="link-grid">
        <NuxtLink to="/about" class="nav-card">
          <h3>About Us</h3>
          <p>私たちについて</p>
        </NuxtLink>
        <NuxtLink to="/contact" class="nav-card">
          <h3>Contact</h3>
          <p>お問い合わせ</p>
        </NuxtLink>
        <NuxtLink to="/blog" class="nav-card">
          <h3>Blog</h3>
          <p>最新の記事</p>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
useHead({
  title: 'ホーム - Nuxt 3 App',
  meta: [
    { name: 'description', content: 'Nuxt 3のホームページです。' }
  ]
})
</script>

<style scoped>
.home-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

h1 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

p {
  color: #7f8c8d;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

.navigation-links {
  margin: 2rem 0;
}

.navigation-links h2 {
  color: #2c3e50;
  margin-bottom: 1.5rem;
  text-align: center;
}

.link-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.nav-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-decoration: none;
  color: inherit;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid #e9ecef;
}

.nav-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.nav-card h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 1.3rem;
}

.nav-card p {
  color: #7f8c8d;
  margin: 0;
  font-size: 0.95rem;
}
</style>