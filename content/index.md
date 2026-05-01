---
template: index-page
data: data/demos.json
title: Markdown Rendering — Prototype Index
---

# Markdown Rendering Engine

This is a prototype rendering engine that turns **Handlebars-flavoured Markdown** into fully styled web pages using **EJS templates** and the **Holiday Extras brand system**.

Content authors write in plain Markdown — structured data lives in JSON, visual output is controlled by EJS templates and a single CSS file built on the official HX design tokens (colours, typography, spacing).

The goal is a lightweight, portable rendering pipeline that works server-side today and can be adapted for other surfaces (email, native, print) later.

---

## Examples

### Hotel Product List
A live product listing page pulling real data from the HAPI hotels API. Cards render hotel images, ratings, pricing, badges and package counts from the API response.

[View Hotels Demo](/hotels)

---

### Booking Extras
An extras selection screen with checkboxes and a Continue CTA. Content is authored in Markdown with structured data in JSON.

[View Extras Demo](/extras)
