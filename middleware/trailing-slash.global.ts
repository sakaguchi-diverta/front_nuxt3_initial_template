export default defineNuxtRouteMiddleware((to) => {
  // クライアントサイドのみで実行
  if (process.client && to.path !== '/' && !to.path.endsWith('/')) {
    return navigateTo(to.path + '/', { redirectCode: 301 })
  }
})