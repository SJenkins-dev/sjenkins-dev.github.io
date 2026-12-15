import type { Collection } from "tinacms";

export const ProjectCollection: Collection = {

  name: "project",
  label: "Portfolio",
  path: "src/content/portfolio_items/",
  format: "mdx",
  ui: {
    router({ document }) {
      return `/portfolio/${document._sys.filename}`;
    },
  },
  fields: [
    {name:"blocks",
    label:"Blocks",
    type: 'object',
    list:true,
    templates:[
      {
      name: 'projectHeroBlock',
      label: 'Project Hero Block',
      fields: [
      {
      type: "image",
      name: "heroImgSrc",
      label: "Hero Image",
      required: false,
      },
      ]
      }
    ]
    },
    {
      type: "string",
      name: "title",
      label: "Title",
      isTitle: true,
      required: true,
    },
    {
      type: 'boolean',
      name: 'featured',
      label: 'Feature this project?'
    },
    {
      type: "image",
      name: "thumbImgSrc",
      label: "Thumbnail Image",
      required: true,
    },
    {
      type: "string",
      name: "thumbImgAlt",
      label: "Thumbnail Image Alt Text",
      required: true,
    },
    {
      type: "string",
      name: "client",
      label: "Client",
      required: true,
    },
    {
      type: "string",
      name: "categories",
      label: "Categories",
      list: true,
      ui:
      {component: 'tags'},
      required: false,
    },
    {
      type: "string",
      name: "description",
      label: "Description",
      required: false,
    },
    {
      type: "string",
      name: "timeframe",
      label: "Timeframe",
      required: false,
    },
    {
      type: "string",
      name: "deliverables",
      label: "Deliverables",
      required: false,
    },
    {
      type: "rich-text",
      name: "challenge",
      label: "Challenge"
    },
    {
      type: "rich-text",
      name: "solution",
      label: "Solution"
    },
    {
      type: "rich-text",
      name: "body",
      label: "Body",
      isBody: true,
      templates: [
        {name: "caseStudyImage",
          label:"Case Study Image",
          fields: [
            {
            name:"imgSrc",
            label: "Image",
            type: "image"},
            {
              name:"imgAlt",
              label: "Image Alt Text",
              type: "string"},
            {name: "imgCaption",
            label: "Image Caption",
            type: "string"
            }
          ]
        }
      ]
    },
    {
      type: "rich-text",
      name: "closing",
      label: "Closing"
    },
  ],
}