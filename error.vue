<template>
  <div class="error-container">
    <div class="error-content">
      <h1 class="error-title">{{ error.statusCode }}</h1>
      <h2 class="error-message">{{ error.statusMessage }}</h2>
      <p class="error-description">
        お探しのページが見つかりませんでした。
      </p>
      <div class="error-actions">
        <NuxtLink to="/" class="home-link">
          ホームに戻る
        </NuxtLink>
        <NuxtLink v-if="error.statusCode === 404 && error.url?.includes('/blog/')" 
                  to="/blog" 
                  class="home-link">
          ブログ一覧に戻る
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  error: {
    type: Object,
    required: true
  }
})

// エラーをクリアしてホームページに戻る
const handleError = () => clearError({ redirect: '/' })
</script>

<style scoped>
.error-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f8f9fa;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.error-content {
  text-align: center;
  padding: 2rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  width: 100%;
}

.error-title {
  font-size: 6rem;
  font-weight: bold;
  color: #e74c3c;
  margin: 0 0 1rem 0;
  line-height: 1;
}

.error-message {
  font-size: 1.5rem;
  color: #2c3e50;
  margin: 0 0 1rem 0;
  font-weight: 600;
}

.error-description {
  font-size: 1rem;
  color: #7f8c8d;
  margin: 0 0 2rem 0;
  line-height: 1.5;
}

.error-actions {
  margin-top: 2rem;
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.home-link {
  display: inline-block;
  padding: 12px 24px;
  background-color: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 500;
  transition: background-color 0.3s ease;
}

.home-link:hover {
  background-color: #2980b9;
}

@media (max-width: 768px) {
  .error-content {
    margin: 1rem;
    padding: 1.5rem;
  }
  
  .error-title {
    font-size: 4rem;
  }
  
  .error-message {
    font-size: 1.25rem;
  }
}
</style>