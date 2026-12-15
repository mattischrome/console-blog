---
title: 'The New New Look Mattischrome'
categories: Blogging
date: '2026-12-13T22:48:20+00:00'
tags: 
  - "Twenty Six"
  - "Blog"
  - "Site Design"
  - "Site Features"
  - "Meta"
  - "Writing"
draft: false
toc: true
hero: images/hero-2.jpg
hero_alt: "A black cat with yellow eyes sits on colorful paper sheets, touching a half-black, half-white circular disk."
hero_caption: "Image generated with OpenAI’s gpt-image-2.5-sunburst on 14 December 2026."
---

It's been a while since I refreshed the look and feel of the blog. While this new design has been up now for at least a month, using it to write more posts and add further features has been an iterative process. This post runs through a few of the different novelties and features of the re-design.

Like everything nowadays the theme started as a prompt to AI. In fact, there were several dry runs to help me understand what I needed to be really specific about. I'm used to this as the old way of doing things was to trawl through catalogues of themes and satisfice my way to a site design that was close to what I wanted. Over the years I've found that there are some features that never get covered by themes and I've learned how to code these myself. I've developed a strong sense of what I want and this was helpful when prompting Claude for several Hugo themes that were pretty ordinary.

The change came when I started to ask more for precisely what I wanted rather than 'a theme' and as soon as I started to do that, the quality of the outputs improved. Even so, my terribly curated collections of posts and typos from over the years hardly represented the idealised sites and examples that Claude has been trained on, and so we had to figure out together how to iron out all the weird inconsistencies. I have to say that Claude has been very polite and discreet about my foibles!

<!--more-->

## Coloured cards

This is something I've often wanted on the blog, different colours for different categories. Even back in the WordPress days I would hand code the CSS for categories to make each one a different colour. Well, I'd ask a friend who knew CSS and they'd IM me back the single line of code to make it happen. Then I'd generalise for the other categories from there. 

Now the README for the GitHub repository that holds this site has a little table showing what the colours are: 

| Swatch | Categories | `--cat` | `--cat-deep` | Colour |
|:---|:---|---|---|---|
| ![](images/swatches/music.svg) | Music, Podcasts | `#e5399e` | `#a91464` | hot magenta |
| ![](images/swatches/books.svg) | Books | `#f4a700` | `#8f6400` | amber |
| ![](images/swatches/understated-classics.svg) | Understated Classics | `#5c7c99` | `#3e566d` | dusty blue |
| ![](images/swatches/ideas.svg) | Ideas | `#00a3c4` | `#006a80` | cyan |
| ![](images/swatches/life-experiences.svg) | Life Experiences, Life Experience | `#ff7a59` | `#a8381d` | coral |
| ![](images/swatches/travel.svg) | Travel | `#1e88e5` | `#135d9e` | clear azure |
| ![](images/swatches/album-digest.svg) | Album Digest, Albums | `#d7263d` | `#9b1528` | crimson |
| ![](images/swatches/writing.svg) | Writing, Short Fiction, Poems | `#6f42c1` | `#53309e` | violet |
| ![](images/swatches/films.svg) | Films, Movies | `#8d5524` | `#6b3f17` | sepia |
| ![](images/swatches/art.svg) | Art, Theatre, Creativity | `#b04bd6` | `#7b2a99` | orchid |
| ![](images/swatches/food.svg) | Food | `#f57c00` | `#9a4a00` | tangerine |
| ![](images/swatches/programming.svg) | Programming, Coding, Software, Technology, Gadgets, LaTeX, R | `#3f51b5` | `#2c3a8c` | indigo |
| ![](images/swatches/blogging.svg) | Blogging, Blog, Meta | `#8fbf26` | `#4f6d14` | lime |
| ![](images/swatches/politics-and-beliefs.svg) | Politics and Beliefs | `#808f1f` | `#525c12` | olive |
| ![](images/swatches/civ.svg) | Civ, Games | `#e0b400` | `#735c00` | gold |
| ![](images/swatches/football.svg) | Football | `#2a4bd7` | `#1e3799` | royal blue |
| ![](images/swatches/mathematics.svg) | Mathematics, Maths, Science | `#ec6a8c` | `#a12f52` | rose |
| ![](images/swatches/photo.svg) | Photo, Photography | `#6b7280` | `#474d57` | graphite |
| ![](images/swatches/cats.svg) | Cats | `#2b2b2b` | `#2b2b2b` | black, obviously |
| ![](images/swatches/garden.svg) | Garden | `#3ba84c` | `#23703b` | leaf green |
| ![](images/swatches/default.svg) | Anything else (e.g. Random), or no category | `#12b0a0` | `#0b6e64` | teal |

The nice thing about these colours is that it encourages me to look at the categories I've covered recently and maybe write something different for the next one, just to keep the colours more varied. There's been a little rewrite of my [about](/about/) page, which also highlights the colours of the different categories.

## Layouts

I'm still getting to grips with these but there are currently three different layouts: long, short, and photo. I've been using the photo layout a lot with my pseudo-advent calendar of "A Year Ago: X" posts featuring (mostly) Australian wildlife. In the past I've often used a random photo and a few words about it while attempting a "don't break the chain" approach to posting, so it's nice to have a way of styling those posts a bit differently. Older posts that were like this often got purged - while the blog currently stands at 443 posts (444 when this one goes up) some previous posts have been removed for being lightweight.

This is another feature that I used a lot more when I wrote in WordPress. They were very big on post formats and there were some stunning themes that made use of them. This Hugo theme is not quite there yet and probably won't ever be, but there is definite scope for extra layouts for regularly occurring posts: album reviews spring to mind.

Initially I wondered whether I might try and cook up some fancy magazine-style layouts, just so that posts looked a little different from one another now and then. But maybe having ten different layouts with one picked at random when you create the post defeats the purpose of creating a consistent appearance for your posts.

## Dark mode

Of course, what every serious website needs is a dark mode. Well, about five years too late, mattischrome finally has one. It toggles. A site audit praised it for looking "designed not generated" which I think is right. It's a very pleasing site to look at in both modes. If I had to say, I think I like the dark mode best even though I'm more of a light mode guy. It definitely works well with the more colourful look.

## Shortcodes

Hugo shortcode syntax has never sat that comfortably with me. Jekyll's shortcodes are also a little odd. But I've tried to make sure that the theme's shortcodes are genuinely useful to me. At the moment there are:

* **figure** - insert a single image, usually with a caption
* **carousel** - insert a carousel of images, initially with just one caption and a counter, but recently modified to include individual captions
* **marginnote** - a short note that goes into the margin, usually for catty asides
* **sidenote** - a sort of cross between a footnote and a catty aside
* **marginfigure** - images that go into the margin if the screen is wide enough and are smooshed into about two thirds of the page if it isn't. Essentially these are for images that are parenthetical or catty asides
* **rawhtml** - mostly for embedding Spotify and Apple Music playlists when I was starting out with Hugo because by default it doesn't allow you to put raw HTML into markdown pages. I've changed some of the settings since so this is mostly a legacy shortcode.

There are a few shortcodes that haven't been used a lot yet and I have plans for a few more. They're really useful for streamlining things you want to include in a post and getting down to the actual writing a bit quicker. I've used figures and carousels a lot while writing the three posts about our big trip to Italy ([1](/posts/big-italy-trip/), [2](/posts/big-italy-trip-part-two/), and [3](/posts/big-italy-trip-part-three/)) so I think having those sorted out is helping me to write more posts.

## Scripts

Claude wrote me some Python scripts that help me better manage the blog.

The first one lists and publishes drafts. It's essentially a wrapper around some Hugo commands but because you can add things like a `--dry-run` flag, I no longer feel afraid of pushing the wrong buttons. Another thing Claude helped me to set up was a dedicated `drafts` folder that Hugo is told to mount alongside the `content/posts` folder when `hugo serve` runs with the `-D` or `--drafts` flags. Because the best way to blog in Hugo is to use bundles, that is a folder for each post with a markdown file and any assets, having a folder with 5 or 6 folders for bundles of draft posts is easier to investigate and manage than among 400+ such folders in the `posts` folder.{{< sidenote >}}Although at the moment with the albums of the year posts coming up, it's more like fourteen folders.{{< /sidenote >}} The draft management script moves the whole folder for the bundle and changes some of the YAML in the markdown file when a post is ready to publish.

Another script looks at all the images in a bundle, scaling them down to the largest size needed and removing any unnecessary EXIF data from them. Again there's a `--dry-run` so you know it's pointing at the correct place and what it is planning to do. I've also converted old GIFs into videos and have some aide memoires for `ffmpeg` to make any videos on the site nice and lean.

Next, I have a script that will prompt the OpenAI API to create a hero image if a post doesn't have one set. It takes the content of the post and adds it to overall art direction instructions. This means that all the AI generated images have a consistent look and feel, and hopefully not slop. There were some errors though which have meant that most of the images generated feature a black cat. I figure it's a mascot for the site and kind of cute. I made sure that the script also writes into any blog post the date of creation and the model used for each hero image made in this way. 

Finally, I have hashed out with Claude a rather odd little pipeline that uses the Apple Voice Memos app to dictate posts. If I record a voice memo on my phone or my Mac and begin with the words "blog post", a script will copy that file and transcribe the audio locally. It then uses Apple's Foundation Models on the command line to work out what the metadata for a draft should be. Then it drops everything into a bundle in the drafts folder. I started 'writing' the first Italy post this way but I haven't used it since. I'm hoping to use it to capture my ideas for posts while I am out for walks when the weather gets better.

I don't keep these scripts in the blog's repo but please get in touch if you want to see them. They are the bits that are gluing together the workflow and helping me to keep multiple ideas on the go, much in the way that a CMS might. I think they are also helping me to write more posts.

## Taxonomy pages

I've written about the [tags](/tags/) page [before](/posts/new-look-mattischrome/), but you should check it out. It's super-duper now.

There's also a [categories](/categories/) page now because a site audit tool asked why there was no similar construct for categories. That page is nice as it reinforces the colour language. This page more than any other made me grasp the nettle and edit the categories of the posts that had strange variants of the more mainstream ones. The table earlier in this post has fewer rows now!

## Site search

Site search has been up for a while but Claude did a really great job of integrating the search results into the site in a much more convincing way than I managed to when writing the previous theme. When you're in the process of changing a site, having a good search in place is really useful for when you need to check that different aspects are working properly. It's also handy when you want to refer back to a previous trip to Italy or work out how you presented the albums of the year two years ago.

Today I used it to see when I first mentioned our cats on the blog. I wondered whether their mascot appearances in the hero images should really predate their existence!

## Stats and Now pages

Out of curiosity more than anything I asked Claude if they could build a stats page for the blog. As always they said yes and very quickly put together the current [stats](/stats/) page. I think my only additional ask was for the categories to be presented in their colours. It's all done in CSS and the information needed comes from Hugo internally. I'd imagined a Python script running over the content folder to generate a CSV file, one that would then generate all the statistics needed. Going through what Claude actually produced taught me more about what can be done with Hugo and might deserve a post of its own.

The Now page was a little simpler and was mostly a matter of gluing together existing templates. The page looks at several folders, each containing images of book covers and film posters. Eventually I'll put board games and video games up too. The music side comes from my Last.fm data and is a more succinct way of using all of that data. There are some deeper problems with how to handle the metadata that I might need to dive into later, but it's working well for now.

## Set for success?

The last time I wrote about a big site redesign I said _"whether this new look is successful or not depends on how often I write new posts."_ That was back in August 2024 and it eventually drove me on to write more posts: 2025 was the busiest year yet on the blog (56 posts, something you can now go check thanks to that swanky stats page) albeit concentrated into January and February where I tried not to break the chain at all costs. Meanwhile, perhaps this post's length demonstrates that it's not just the new look that provides the drive for more posts but a lot of extra affordances and machinery. I'm having fun at the moment. I hope it continues. 