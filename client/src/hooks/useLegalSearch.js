import { LEGAL_KNOWLEDGE_BASE, STOP_WORDS } from '../data/knowledgeBase';

export function useLegalSearch() {
  const searchProblemSolutions = (rawQuery) => {
    if (!rawQuery || rawQuery.trim().length < 2) return [];
    const queryLower = rawQuery.toLowerCase();
    const tokens = queryLower.replace(/[^\w\s]/gi,'').split(/\s+/)
      .filter(w => w.length > 1 && !STOP_WORDS.has(w));
    if (tokens.length === 0) return [];

    const results = [];
    LEGAL_KNOWLEDGE_BASE.forEach(item => {
      let score = 0;

      // 1. Exact problem phrase match (+25)
      item.problems.forEach(prob => {
        if (queryLower.includes(prob) || prob.includes(queryLower)) score += 25;
      });

      // 2. Keyword matches (+10 exact, +4 partial)
      tokens.forEach(token => {
        if (item.keywords.includes(token)) {
          score += 10;
        } else {
          item.keywords.forEach(kw => {
            if (kw.startsWith(token) || token.startsWith(kw)) score += 4;
          });
        }
      });

      // 3. Section / Title match (+15)
      tokens.forEach(token => {
        if (item.section.toLowerCase().includes(token) || item.title.toLowerCase().includes(token)) score += 15;
      });

      if (score > 0) results.push({ ...item, score });
    });

    return results.sort((a, b) => b.score - a.score);
  };

  return { searchProblemSolutions };
}
