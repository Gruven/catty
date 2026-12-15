export const languages = ['ru', 'be', 'uk', 'ba', 'tt', 'kk', 'en', 'zh', 'ja', 'ko']

// Only a manual choice overrides the browser's ordered language preferences.
export function chooseLanguage(saved, preferences) {
  if (languages.includes(saved)) return saved
  for (const tag of preferences) {
    const code = tag.toLowerCase().split('-')[0]
    if (languages.includes(code)) return code
  }
  return 'en'
}
