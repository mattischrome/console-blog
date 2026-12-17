---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date }}
draft: true
layout: album_review
categories: [Music]     # first entry sets the colour
tags: []
hero: images/cover.jpg  # the album cover: shown square and untinted on cards
hero_alt: ""            # e.g. "Cover of <Album> by <Artist>"
# hero_caption: ""      # optional caption under the cover on the post
# toc: true             # show a table of contents (for heading-heavy posts)
---

Put the cover (ideally square) in the `images/` folder as `cover.jpg`.
