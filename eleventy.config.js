// Luxon date/time formatting module
const { DateTime } = require('luxon');

// Eleventy RSS plugin
const rssPlugin = require('@11ty/eleventy-plugin-rss').default;

// Markdown - link attribute plugin
const markdownLinkAttr = require('markdown-it-link-attributes');

module.exports = async function(eleventyConfig) {

  // Add RSS plugin
  eleventyConfig.addPlugin(rssPlugin);

  // Use 'src' as input directory
  eleventyConfig.setInputDirectory("src");
  
  // Passthrough copy of 'static' folder
  eleventyConfig.addPassthroughCopy("src/static");

  // "Deep merge" the Eleventy data cascade
  eleventyConfig.setDataDeepMerge(true);

  // Add a template filter to format a date object as a friendly date
  eleventyConfig.addFilter("readableDate", dateObj => {
    return DateTime.fromJSDate(dateObj, {zone: 'America/New_York'}).toFormat("LLLL d, yyyy");
  });

  // Template filter for W3C date string
  eleventyConfig.addFilter('htmlDateString', (dateObj) => {
    return DateTime.fromJSDate(dateObj, {zone: 'America/New_York'}).toFormat('yyyy-LL-dd');
  });

  // Enable excerpts in post files
  eleventyConfig.setFrontMatterParsingOptions({
		excerpt: true,
		// Optional, default is "---"
		excerpt_separator: "<!-- excerpt -->",
	});

  // Don't write drafts in build mode
  // (add 'draft: true' to a post's front matter to keep it from publishing)
  eleventyConfig.addPreprocessor("drafts", "*", (data, content) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") {
      return false;
    }
  });

  // Build a list of tags to generate pages of posts matching that tag
  eleventyConfig.addCollection("tagList", collection => {
    const tagsObject = {}
    collection.getAll().forEach(item => {
      if (!item.data.tags) return;
      item.data.tags
        .filter(tag => !['post', 'all'].includes(tag))
        .forEach(tag => {
          if(typeof tagsObject[tag] === 'undefined') {
            tagsObject[tag] = 1
          } else {
            tagsObject[tag] += 1
          }
        });
    });

    const tagList = []
    Object.keys(tagsObject).forEach(tag => {
      tagList.push({ tagName: tag, tagCount: tagsObject[tag] })
    })
    return tagList.sort((a, b) => b.tagCount - a.tagCount)

  });

  // markdown-it-link-attributes
  // Open external links from Markdown in new window/tab
  eleventyConfig.amendLibrary("md", (mdLib) => mdLib.use(
    markdownLinkAttr,
    [
      {
        matcher(href) {
          return href.match(/^https?:\/\//);
        },
        attrs: {
          target: "_blank"
        }
      }
    ]
  ));

};