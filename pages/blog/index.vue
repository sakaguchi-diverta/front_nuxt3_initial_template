<template>
  <div class="blog-container">
    <h1>Blog</h1>
    <p class="lead">最新の記事_</p>
    
    <div v-if="posts && posts.length" class="blog-grid">
      <article v-for="post in posts" :key="post.topics_id" class="blog-card">
        <div class="blog-image">
          <img :src="post.thumbnail?.url || 'https://via.placeholder.com/800x400'" :alt="post.subject" />
        </div>
        <div class="blog-content">
          <h2>{{ post.subject }}</h2>
          <p class="blog-excerpt">{{ post.description }}</p>
          <div class="blog-meta">
            <span class="blog-date">{{ formatDate(post.ymd) }}</span>
            <span class="blog-category">{{ post.contents_type_nm }}</span>
          </div>
          <NuxtLink :to="`/blog/${post.slug}`" class="read-more">
            続きを読む
          </NuxtLink>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
// データの取得
const { data: posts } = await useAsyncData('blog-posts', () => $fetch('/api/blog'))

// 日付フォーマット関数
const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

useHead({
  title: 'Blog - 最新の記事',
  meta: [
    { name: 'description', content: '技術記事、チュートリアル、デザインに関する最新の記事をご紹介します。' }
  ]
})
</script>

<style scoped>
.blog-container {
  max-width: 1200px;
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

.blog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.blog-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.blog-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.blog-image {
  width: 100%;
  height: 200px;
  overflow: hidden;
}

.blog-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.blog-content {
  padding: 1.5rem;
}

.blog-content h2 {
  color: #2c3e50;
  font-size: 1.3rem;
  margin-bottom: 0.75rem;
  line-height: 1.4;
}

.blog-excerpt {
  color: #555;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.blog-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 0.9rem;
}

.blog-date {
  color: #7f8c8d;
}

.blog-category {
  background: #3498db;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.8rem;
}

.read-more {
  color: #3498db;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.read-more:hover {
  color: #2980b9;
}

@media (max-width: 768px) {
  .blog-container {
    padding: 1rem;
  }
  
  h1 {
    font-size: 2rem;
  }
  
  .blog-grid {
    grid-template-columns: 1fr;
  }
}
</style>
