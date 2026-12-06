import type { Site, Page, Links, Socials } from "@types"

// Global
export const SITE: Site = {
  TITLE: "Space of Hongcheng Xie",
  DESCRIPTION: "Welcome to the world of Hongcheng Xie",
  AUTHOR: "Hongcheng Xie",
}

// Work Page
export const WORK: Page = {
  TITLE: "About",
  DESCRIPTION: "About me",
}

// Blog Page
export const BLOG: Page = {
  TITLE: "Ideas",
  DESCRIPTION: "My personal ideas",
}

// Projects Page 
export const PROJECTS: Page = {
  TITLE: "Projects",
  DESCRIPTION: "About what I did",
}

// Search Page
export const SEARCH: Page = {
  TITLE: "Search",
  DESCRIPTION: "Search all posts and projects by keyword.",
}

// Links
export const LINKS: Links = [
  { 
    TEXT: "Home", 
    HREF: "/", 
  },
  { 
    TEXT: "About me",
    HREF: "/work", 
  },
  { 
    TEXT: "My Ideas",
    HREF: "/blog", 
  },
  { 
    TEXT: "Projects", 
    HREF: "/projects", 
  },
]

// Socials
export const LINKEDIN_URL = "https://www.linkedin.com/in/jerryxie96/"

export const SOCIALS: Socials = [
  { 
    NAME: "Github",
    ICON: "github",
    TEXT: "jerryxie96",
    HREF: "https://github.com/jerryxie96"
  },
]

