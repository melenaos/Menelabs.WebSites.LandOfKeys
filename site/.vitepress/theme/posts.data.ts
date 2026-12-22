import { createContentLoader } from 'vitepress'

export interface Post {
  url: string
  title: string
  excerpt: string
  date: string
  author: string
  tags: string[]
  image?: string
}

declare const data: Post[]
export { data }

export default createContentLoader('blog/*.md', {
  transform(raw): Post[] {
    return raw
      .filter((p) => p.frontmatter.layout === 'post' && !p.frontmatter.draft)
      .map((p) => ({
        url: p.url,
        title: p.frontmatter.title,
        excerpt: p.frontmatter.excerpt ?? '',
        date: new Date(p.frontmatter.date).toISOString(),
        author: p.frontmatter.author ?? 'Menelaos Vergis',
        tags: p.frontmatter.tags ?? [],
        image: p.frontmatter.image,
      }))
      .sort((a, b) => +new Date(b.date) - +new Date(a.date))
  },
})
