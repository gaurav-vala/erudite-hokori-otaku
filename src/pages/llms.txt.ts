import { SITE } from '@/consts'
import { getAllPosts, getSortedTags } from '@/lib/data-utils'
import type { APIRoute } from 'astro'

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.href ?? SITE.href).replace(/\/$/, '')
  const posts = await getAllPosts()
  const tags = await getSortedTags()

  const lines: string[] = [
    `# ${SITE.title}`,
    '',
    `> ${SITE.description}`,
    '',
    `- Author: ${SITE.author}`,
    `- Website: ${baseUrl}`,
    `- RSS: ${baseUrl}/rss.xml`,
    `- Sitemap: ${baseUrl}/sitemap-index.xml`,
    '',
    '## Channels',
    '',
    '- Instagram (Main): https://www.instagram.com/hokoriotaku/',
    '- Instagram (India): https://www.instagram.com/hokori.otaku/',
    '- Instagram (Boruto): https://www.instagram.com/borutojidai/',
    '- YouTube: https://www.youtube.com/@HokoriOtaku',
    '- X: https://x.com/hokoriOtaku',
    '',
    '## Topic Hubs',
    '',
    ...tags
      .slice(0, 15)
      .map(
        ({ tag, count }) =>
          `- [${tag}](${baseUrl}/tags/${encodeURIComponent(tag)}): ${count} posts`,
      ),
    '',
    '## All Posts',
    '',
    ...posts.map((post) => {
      const date = post.data.date.toISOString().split('T')[0]
      const postTags = post.data.tags?.length
        ? ` [${post.data.tags.join(', ')}]`
        : ''
      return `- [${post.data.title}](${baseUrl}/blog/${post.id}) (${date})${postTags}: ${post.data.description}`
    }),
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
