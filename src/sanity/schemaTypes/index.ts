import { type SchemaTypeDefinition } from 'sanity'

import course from './course'
import post from './post'
import university from './university'
import stat from './stat'
import siteSettings from './siteSettings'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [course, post, university, stat, siteSettings],
}
