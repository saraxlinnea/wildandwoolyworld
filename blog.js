// Wild & Wooly World — blog posts (migrated from wildandwoolyworld.com)

const BLOG_POSTS = [
  {
    slug: "dyeing-with-nature",
    title: "Dyeing with nature",
    date: "May 2025",
    layout: "split",
    image: "blog-9863_orig.jpeg",
    imageCaption: null,
    body: [
      "Found this interesting chart of what colors can be obtained from plants, at the Arboretum outside of Flagstaff, Arizona. Did a number of hikes around Sedona and am hoping to do some works in red now. Will be using my usual acid dyes from Dharma Trading though."
    ]
  },
  {
    slug: "reading-unraveling-by-peggy-orenstein-published-2023",
    title: "Reading: Unraveling by Peggy Orenstein, published 2023",
    date: "May 2023",
    layout: "prose",
    image: "process-5774554.jpg",
    body: [
      "The autho, who lives in Berkeley, tells of traveling to Sonoma to sheer sheep, process the fleece and knit a sweater. Takes place during the pandemic. Lots of interesting facts around sheep, wool, California fires, words related to spinning.",
      "It contains interesting facts:",
      "- \"California only has the mill capacity to process ten thousand pounds [of fleece] annually, yet the state produces three million - about a quarter of the country's total production.\"",
      "- \"there are about 90 percent fewer sheep in the U.S. than there were at their peak in the 1940s, much of that decline happening over the last thirty years.\"",
      "- \"swarf\" is \" all the nasty bits: straw, dead bugs, burrs, pee, manure, flakes"
    ]
  },
  {
    slug: "california-fiberfestival-booneville-ca-sep-14-16-2019",
    title: "California Fiberfestival, Boonville, CA, Sep 13–15, 2019",
    date: "September 2019",
    layout: "hero-gallery",
    image: "blog-1765.jpg",
    imageCaption: "Sheep shearing",
    gallery: [
      "blog-1767.jpg",
      "blog-1768.jpg",
      "blog-1769.jpg",
      "blog-1770.jpg"
    ],
    body: [
      "Bought some interesting fibers I will have to incorporate into something sometime: re-cycled sari silk, yarn with lots of curly locks, handprinted bamboo fiber, remnants left after the carding process."
    ]
  }
];

function getBlogPost(slug) {
  return BLOG_POSTS.find(p => p.slug === slug);
}

function getBlogPreview(post) {
  if (!post.body || !post.body.length) return '';
  return post.body[0];
}
