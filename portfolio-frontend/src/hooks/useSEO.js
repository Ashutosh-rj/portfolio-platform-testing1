import { useEffect } from 'react'

export function useSEO({ title, description, path = '' }) {
  useEffect(() => {
    document.title = title
    setMeta('name',     'description',    description)
    setMeta('property', 'og:title',       title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url',         `https://yourportfolio.com${path}`)
    setMeta('name',     'twitter:title',       title)
    setMeta('name',     'twitter:description', description)
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `https://yourportfolio.com${path}`)
  }, [title, description, path])
}

function setMeta(attrName, attrValue, content) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}
