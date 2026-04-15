const GA_ID = 'G-XXXXXXXXXX'

function gtag(...args) {
  if (typeof window !== 'undefined' && window.gtag) window.gtag(...args)
}

export const analytics = {
  pageView(path) {
    gtag('config', GA_ID, { page_path: path, page_title: document.title })
  },
  event(eventName, params = {}) { gtag('event', eventName, params) },
  projectView(title)  { gtag('event', 'project_view',         { event_category: 'engagement', event_label: title }) },
  contactSubmit()     { gtag('event', 'contact_form_submit',  { event_category: 'conversion' }) },
  resumeDownload()    { gtag('event', 'resume_download',      { event_category: 'engagement' }) },
  githubClick(title)  { gtag('event', 'github_link_click',    { event_category: 'engagement', event_label: title }) },
  themeToggle(theme)  { gtag('event', 'theme_toggle',         { event_category: 'ui', event_label: theme }) },
}
