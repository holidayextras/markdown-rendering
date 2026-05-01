---
template: layout
data: data/hotels.json
title: Hotels at Manchester Airport
---

# Hotels at Manchester Airport

Showing hotel packages for Manchester Airport.

{{#each products}}
## {{name}}

> {{highlight}}

- **Location:** {{location}}
- **Price:** Hotel packages from **£{{price}}**
- **Rating:** {{rating}}

{{description}}

{{#if packageCount}}
[Show Packages ({{packageCount}})]({{links.packages}})
{{else}}
[Choose]({{links.choose}})
{{/if}}
{{/each}}
