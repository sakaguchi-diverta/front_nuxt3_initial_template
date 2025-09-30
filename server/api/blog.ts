export default defineCachedEventHandler(
  async () => {
    const response = await $fetch<{ list: any[] }>('https://sakaguchi-nuxt.g.kuroco.app/rcms-api/3/blog')
    return response.list
  },
  {
    maxAge: 60 * 5, // 5分キャッシュ
    getKey: () => 'blog-posts'
  }
)