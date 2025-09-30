<template>
  <div class="contact-container">
    <h1>Contact</h1>
    <p class="lead">お問い合わせ</p>
    
    <div class="contact-content">
      <div class="contact-info">
        <h2>連絡先情報</h2>
        <div class="info-item">
          <h3>📧 メールアドレス</h3>
          <p>contact@example.com</p>
        </div>
        <div class="info-item">
          <h3>📞 電話番号</h3>
          <p>03-1234-5678</p>
        </div>
        <div class="info-item">
          <h3>📍 住所</h3>
          <p>東京都渋谷区恵比寿1-2-3<br>恵比寿ビル 5F</p>
        </div>
        <div class="info-item">
          <h3>🕒 営業時間</h3>
          <p>平日 9:00 - 18:00</p>
        </div>
      </div>
      
      <div class="contact-form">
        <h2>お問い合わせフォーム</h2>
        <form @submit.prevent="submitForm">
          <div class="form-group">
            <label for="name">お名前 *</label>
            <input 
              id="name" 
              v-model="form.name" 
              type="text" 
              required 
              class="form-input"
            >
          </div>
          
          <div class="form-group">
            <label for="email">メールアドレス *</label>
            <input 
              id="email" 
              v-model="form.email" 
              type="email" 
              required 
              class="form-input"
            >
          </div>
          
          <div class="form-group">
            <label for="subject">件名 *</label>
            <input 
              id="subject" 
              v-model="form.subject" 
              type="text" 
              required 
              class="form-input"
            >
          </div>
          
          <div class="form-group">
            <label for="message">メッセージ *</label>
            <textarea 
              id="message" 
              v-model="form.message" 
              required 
              rows="5" 
              class="form-textarea"
            ></textarea>
          </div>
          
          <button type="submit" class="submit-btn" :disabled="isSubmitting">
            {{ isSubmitting ? '送信中...' : '送信する' }}
          </button>
        </form>
      </div>
    </div>
    
    <div class="navigation">
      <NuxtLink to="/" class="nav-link">ホームに戻る</NuxtLink>
      <NuxtLink to="/about" class="nav-link">私たちについて</NuxtLink>
    </div>
  </div>
</template>

<script setup>
const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)

const submitForm = async () => {
  isSubmitting.value = true
  
  // 実際の送信処理をシミュレート
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  alert('お問い合わせありがとうございます。内容を確認の上、ご連絡いたします。')
  
  // フォームをリセット
  form.value = {
    name: '',
    email: '',
    subject: '',
    message: ''
  }
  
  isSubmitting.value = false
}

useHead({
  title: 'Contact - お問い合わせ',
  meta: [
    { name: 'description', content: 'お問い合わせフォーム、連絡先情報をご案内します。' }
  ]
})
</script>

<style scoped>
.contact-container {
  max-width: 1000px;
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

.contact-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-bottom: 2rem;
}

.contact-info h2,
.contact-form h2 {
  color: #2c3e50;
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  border-bottom: 2px solid #3498db;
  padding-bottom: 0.5rem;
}

.info-item {
  margin-bottom: 1.5rem;
}

.info-item h3 {
  color: #2c3e50;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}

.info-item p {
  color: #555;
  margin: 0;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  color: #2c3e50;
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.submit-btn {
  background-color: #3498db;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.submit-btn:hover:not(:disabled) {
  background-color: #2980b9;
}

.submit-btn:disabled {
  background-color: #bdc3c7;
  cursor: not-allowed;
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
  .contact-container {
    padding: 1rem;
  }
  
  .contact-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  h1 {
    font-size: 2rem;
  }
  
  .navigation {
    flex-direction: column;
  }
}
</style>
