/* eslint-disable import/no-anonymous-default-export */
import { relative } from 'path'

const buildEslintCommand = (filenames) =>
  `next lint --fix --file ${filenames.map((f) => relative(process.cwd(), f)).join(' --file ')}`

export default {
  '*.{js,jsx,ts,tsx}': [buildEslintCommand, () => 'tsc --noEmit'],
  '*.{css,scss}': ['prettier --write'],
  '*.{json,md}': ['prettier --write'],
}
