import fs from 'node:fs'
import path from 'node:path'

/**
 * Recursively scans the content directory for Markdown files marked as drafts
 * and returns their route paths to be excluded from the sitemap.
 */
function getDraftPaths(dir: string, baseDir: string = ''): string[] {
  const files = fs.readdirSync(dir, { withFileTypes: true })
  let drafts: string[] = []

  for (const file of files) {
    const fullPath = path.join(dir, file.name)
    if (file.isDirectory()) {
      drafts = drafts.concat(getDraftPaths(fullPath, path.join(baseDir, file.name)))
    } else if (file.isFile() && file.name.endsWith('.md')) {
      const content = fs.readFileSync(fullPath, 'utf-8')
      if (/^draft:\s*true/m.test(content)) {
        let route = path.join(baseDir, file.name.replace(/\.md$/, '')).replace(/\\/g, '/')
        if (route.endsWith('/index')) {
          route = route.slice(0, -6)
        } else if (route === 'index') {
          route = '/'
        }

        if (!route.startsWith('/')) {
          route = '/' + route
        }

        if (route === '') route = '/'
        drafts.push(route)
      }
    }
  }
  return drafts
}

/**
 * Returns a list of routes to exclude from the sitemap based on draft status.
 */
export function getExcludedRoutes(): string[] {
  const contentDir = path.resolve(process.cwd(), 'content')
  // Handle case where content dir might not exist yet (e.g. CI init)
  return fs.existsSync(contentDir) ? getDraftPaths(contentDir) : []
}
