import type { Collection } from "tinacms";

export const PageCollection: Collection = {
  name: "page",
  label: "Pages",
  path: "src/content/page",
  format: "mdx",
  ui: {
    router: ({ document }) => {
      return `/${document._sys.filename}`;
    },
  },
  fields: [
    {
      name: "seoTitle",
      label: 'Page Title',
      type: "string",
      required: true
    },
    { name: 'blocks',
      label: "Blocks",
      type:'object',
      list: true,
      templates: [
        {
        name: 'heroBlock',
        label: 'Hero Block',
        fields: [
          {
          name: 'overline',
          label: 'Overline',
          type: 'string',
          },
          {
          name: 'heading',
          label: 'Heading',
          type: 'string',
          },
          {
          name: 'lede',
          label: 'Lede',
          type: 'string',
          },
        ],
        },
        {
          name: 'featuredWorkBlock',
          label: 'Featured Work Block',
          fields: [{
            name: 'content',
            type: 'rich-text',
            }]
        },
        {
          name: 'textBlock',
          label: 'Text Block',
          fields: [{
            name: 'content',
            type: 'rich-text',
            }]
        },
        {
          name: 'aboutBlock',
          label: 'About Block',
          fields: [
             {
          name: 'intro_block',
          label: 'Intro Section',
          type:'object',
          list:false,
          fields: [ {
            name: 'intro_heading',
            type: 'string',
            label: 'Intro Heading'
            },
            {
            name: 'intro_copy',
            type: 'rich-text',
            label: 'Intro Text'
            },
            {
          name: 'links',
          label: "Links",
          type: 'object',
          list: true,
          fields: [
            {type: 'string', name: 'link', label: 'Link Location'},
            {type: 'string', name: 'label', label: 'Link Text'},
            {type: 'string', name: 'style', label: 'Link Style', options: ['primary', 'secondary']},
          ],
          },
            {
            name: 'workflow_heading',
            type: 'string',
            label: 'Workflow Heading'
            },
            {
            name: 'workflow_steps',
            type: 'object',
            label: 'Workflow Steps',
            list: true,
            fields: [
              {type: 'string', name:'icon', label: 'Icon'},
              {type: 'string', name: 'heading', label: 'Heading'},
              {type: 'string', name: 'description', label: 'Description'},
            ]
            },
          ]
        },
        {name: 'skills_block',
          label: 'Skills Section',
          type:'object',
          list:false,
          fields: [
            {
            name: 'skillset_heading',
            type: 'string',
            label: 'Skillset Heading'
            },
             {
              name: 'skillcards',
              label: "Skills",
              type: 'object',
              list: true,
              fields: [
                {type: 'string', name: 'heading', label: 'Card Heading'},
                {type: 'string', name: 'skill_name', label: 'Skill Name'},
                {type: 'string', name: 'description', label: 'Skill Description'},
                {type: 'string', name: 'tags', label: 'Software', list: true, ui: {component: 'tags'}, required: false},
              ],
              }
            ]
          }
          ]
        },
      ],
    },
    {
      name: "body",
      type: "rich-text",
      isBody: true,
      required: true
    },
  ]
}
