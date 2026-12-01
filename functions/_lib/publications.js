/**
 * Explicitly approved public articles only.
 * Jay retired the old automatic blog on November 15, 2026.
 * Keep old feed items out. New videos, transcripts and Reddit-derived articles
 * require Jay's review before adding a complete record here.
 *
 * Record fields: slug, title, author ('jay'), published_at (YYYY-MM-DD),
 * meta_description, body (Markdown). Include a source/video link in body.
 * Never invent personal experiences, client examples or quotations.
 */
export const PUBLISHED_POSTS = [
  {
    slug: 'steer-interviewer-shaky-topics-19tdybprjp337',
    title: 'How do you STEER an interviewer away from shaky topics?',
    author: 'jay',
    published_at: '2026-11-30',
    meta_description: 'Have one decision and a specific result ready, and lean into the origin story rather than cramming the old project.',
    body: `Context: The poster has a senior software engineering interview this week and is worried about questions on a game startup still listed on their resume. They've forgotten much of the implementation and want to know if they can handle it without cramming.

Jay's reply in r/interviews

You’ve already got a good answer if they ask about the game - “The game is actually where I got interested in full-stack work. I got to take that further at [web startup], where I built [something specific that fits this role].”

I wouldn’t spend the next few days cramming the architecture. I’d have one decision you made and why you made it ready to talk through using a specific example with result, then lean into that 'origin story' that got you interested in full-stack work and ultimately the [relevant experience].

[Read Jay's reply on Reddit](https://www.reddit.com/r/interviews/comments/1y8mkr4/how_do_you_steer_an_interviewer_away_from_shaky/19tdybprjp337/)

[Read the original post and full discussion](https://www.reddit.com/r/interviews/comments/1y8mkr4/how_do_you_steer_an_interviewer_away_from_shaky/)`
  }
];
