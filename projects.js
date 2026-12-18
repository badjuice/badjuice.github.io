/* Fills the Projects window from repos.js (GitHub data) and the list in data.js.
 * - a listed repo takes its description, language and link from GitHub;
 * - a listed repo that is no longer public is dropped;
 * - a public repo that isn't listed is added at the end. */
(function () {
  'use strict';
  const site = window.SITE;
  const repos = window.REPOS;
  if (!site || !Array.isArray(repos)) return;
  // A repo description may end with a link that the card's Play button already gives.
  const blurb = (text) => (text || '').replace(/\s*Can be played here:.*$/, '');
  const card = (r, p) => ({
    name: r.name, description: blurb(r.description), tags: r.language ? [r.language] : [], url: r.url, ...p,
  });
  const listed = site.projects || [];
  const known = new Set([...listed.map((p) => p.repo), ...(site.hideRepos || [])]);
  site.projects = [
    ...listed.flatMap((p) => {
      if (!p.repo) return [p];
      const r = repos.find((x) => x.name === p.repo);
      return r ? [card(r, p)] : [];
    }),
    ...repos.filter((r) => !known.has(r.name)).map((r) => card(r, { repo: r.name })),
  ];
})();
