## {{name}}

{{#if logoUrl}}![{{name}}]({{logoUrl}}){{/if}}

**{{stars}} Star**

{{#if highlight}}> {{highlight}}{{/if}}

[Map]({{links.map}}) | [Photos]({{links.photos}}) | [Packages]({{links.packages}}) | [Reviews]({{links.reviews}})

- **Location:** {{location}}
- **Price:** Hotel packages from **£{{price}}**
- **Rating:** {{rating}}

{{#each badges}}
- {{this}}
{{/each}}

{{description}}

{{#if packageCount}}[Show Packages ({{packageCount}})]({{links.packages}}){{else}}[Choose]({{links.choose}}){{/if}}
