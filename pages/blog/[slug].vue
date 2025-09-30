<template>
  <div class="blog-post-container">
    <div v-if="pending" class="loading">
      <p>記事を読み込み中...</p>
    </div>
    
    <div v-else-if="post" class="blog-post">
      <div class="blog-header">
        <h1>{{ post.subject }}</h1>
        <div class="blog-meta">
          <span class="blog-date">{{ formatDate(post.ymd) }}</span>
          <span class="blog-category">{{ post.contents_type_nm }}</span>
        </div>
      </div>

      <div class="blog-image">
        <img :src="post.thumbnail?.url || 'https://via.placeholder.com/800x400'" :alt="post.subject" />
      </div>

      <div class="blog-content">
        <p class="blog-excerpt">{{ post.description }}</p>
        <div class="blog-body" v-html="post.body"></div>
      </div>
      
      <div class="blog-navigation">
        <NuxtLink to="/blog" class="nav-link">← ブログ一覧に戻る</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const slug = route.params.slug

// ブログ記事データを取得
const { data: post, pending, error } = await useAsyncData(
  `blog-${slug}`,
  async () => {
    const posts = await $fetch('/api/blog')
    const post = posts.find(p => p.slug === slug)

    if (!post) {
      throw createError({
        statusCode: 404,
        statusMessage: 'ページが見つかりません'
      })
    }

    return post
  }
)

// エラーが発生した場合、エラーページを表示
if (error.value) {
  throw createError({
    statusCode: error.value.statusCode || 404,
    statusMessage: error.value.statusMessage || 'ページが見つかりません'
  })
}

// 日付フォーマット関数
const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

useHead(() => ({
  title: post.value ? `${post.value.subject} - Blog` : '記事が見つかりません',
  meta: [
    { name: 'description', content: post.value?.description || '記事が見つかりません。' }
  ]
}))
</script>

<style scoped>
.blog-post-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.loading {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.blog-header {
  margin-bottom: 2rem;
}

.blog-header h1 {
  color: #2c3e50;
  font-size: 2.5rem;
  margin-bottom: 1rem;
  line-height: 1.3;
}

.blog-meta {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  font-size: 1rem;
}

.blog-date {
  color: #7f8c8d;
}

.blog-category {
  background: #3498db;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.9rem;
}

.blog-image {
  width: 100%;
  height: 400px;
  margin-bottom: 2rem;
  border-radius: 8px;
  overflow: hidden;
}

.blog-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.blog-content {
  line-height: 1.8;
}

.blog-excerpt {
  font-size: 1.2rem;
  color: #555;
  font-style: italic;
  margin-bottom: 2rem;
  padding: 1rem;
  background: #f8f9fa;
  border-left: 4px solid #3498db;
  border-radius: 4px;
}

.blog-body {
  color: #2c3e50;
}

.blog-body h2 {
  font-size: 1.8rem;
  margin: 2rem 0 1rem;
  border-bottom: 2px solid #3498db;
  padding-bottom: 0.5rem;
}

.blog-body h3 {
  font-size: 1.4rem;
  margin: 1.5rem 0 1rem;
  color: #34495e;
}

.blog-body p {
  margin-bottom: 1.5rem;
}

.blog-body ul {
  margin: 1rem 0;
  padding-left: 2rem;
}

.blog-body li {
  margin-bottom: 0.5rem;
}

.blog-body pre {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 1.5rem 0;
}

.blog-body code {
  font-family: 'Monaco', 'Menlo', 'Consolas', monospace;
  font-size: 0.9em;
}

.blog-navigation {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid #e9ecef;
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
  .blog-post-container {
    padding: 1rem;
  }
  
  .blog-header h1 {
    font-size: 2rem;
  }
  
  .blog-image {
    height: 250px;
  }
}
</style>