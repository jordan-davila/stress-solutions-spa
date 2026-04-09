/* eslint-disable -- auto generated */
/* This file will be auto-generated when Contentful is connected. */
/* Run `pnpm generate:types` after setting up your .env.local */
/* The types below are minimal stubs used by UI components and sample blocks. */
import type { AssetFields } from 'contentful'

/** Base type for all parsed Contentful entries */
export type ContentfulParsedEntry = {
  sysType: string
  sysId: string
  [key: string]: unknown
}

export enum CONTENT_TYPE {}

/******* Stub types used by UI primitives & blocks *******/

export type ContentfulPageFields = {
  sysType: 'page'
  sysId: string
  slug: string
  title: string
  [key: string]: unknown
} & ContentfulParsedEntry

export type ContentfulElementImageFields = {
  sysType: 'elementImage'
  sysId: string
  image: AssetFields
  alt: string
  caption?: string
  mobileImage?: AssetFields
} & ContentfulParsedEntry

export type ContentfulElementLinkFields = {
  sysType: 'elementLink'
  sysId: string
  label: string
  page?: ContentfulPageFields
  externalUrl?: string
  icon?: AssetFields
  openInNewTab?: boolean
} & ContentfulParsedEntry

export type ContentfulSectionBlockFields = {
  sysType: 'sectionBlock'
  sysId: string
  systemTitle: string
  variant: string
  anchorId?: string
  eyebrow?: string
  headline?: string
  subheadline?: string
  description?: string
  image?: ContentfulElementImageFields
  images?: Array<ContentfulElementImageFields>
  video?: AssetFields
  cta?: ContentfulElementLinkFields
  theme?: 'light' | 'dark'
} & ContentfulParsedEntry
