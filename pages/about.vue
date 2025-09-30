<template>
  <div class="about-container">
    <h1>About Us</h1>
    <p class="lead">私たちについて</p>
    
    <div class="content">
      <h2>会社概要</h2>
      <p>
        私たちは最新のWeb技術を活用して、ユーザーにとって価値のあるサービスを提供しています。
        Nuxt 3とVue.jsを使用して、高速で使いやすいWebアプリケーションを構築しています。
      </p>
      
      <h2>技術スタック</h2>
      <ul class="tech-list">
        <li>Nuxt 3</li>
        <li>Vue.js 3</li>
        <li>TypeScript</li>
        <li>Vite</li>
        <li>Tailwind CSS</li>
      </ul>
      
      <h2>お問い合わせ</h2>
      <p>
        ご質問やご相談がございましたら、お気軽にお問い合わせください。
      </p>
    </div>
    
    <div class="navigation">
      <NuxtLink to="/" class="nav-link">ホームに戻る</NuxtLink>
      <NuxtLink to="/contact" class="nav-link">お問い合わせ</NuxtLink>
    </div>
  </div>
</template>

<script setup>
useHead({
  title: 'About Us - 私たちについて',
  meta: [
    { name: 'description', content: '私たちの会社について、技術スタック、お問い合わせ方法をご紹介します。' }
  ]
})
</script>

<style scoped>
.about-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

h1 {
  color: #2c3e50;
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.lead {
  color: #7f8c8d;
  font-size: 1.2rem;
  margin-bottom: 2rem;
}

.content {
  margin-bottom: 2rem;
}

h2 {
  color: #2c3e50;
  font-size: 1.5rem;
  margin: 2rem 0 1rem 0;
  border-bottom: 2px solid #3498db;
  padding-bottom: 0.5rem;
}

p {
  color: #555;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.tech-list {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin: 1rem 0;
}

.tech-list li {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
  color: #2c3e50;
  font-weight: 500;
  border: 1px solid #e9ecef;
}

.navigation {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  flex-wrap: wrap;
}

.nav-link {
  display: inline-block;
  padding: 12px 24px;
  background-color: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 500;
  transition: background-color 0.3s ease;
}

.nav-link:hover {
  background-color: #2980b9;
}

@media (max-width: 768px) {
  .about-container {
    padding: 1rem;
  }
  
  h1 {
    font-size: 2rem;
  }
  
  .navigation {
    flex-direction: column;
  }
}
</style>
