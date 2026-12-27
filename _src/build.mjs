import { readFileSync, writeFileSync } from 'node:fs'
import projects from './projects.mjs'

const pages = [
  {
    name: 'Home', url: '/', source: 'home',
    title: 'Shiv Sharma | Senior Software Engineer at Zeeve',
    description: 'Shiv Sharma, blockchain engineer and Besu Certified Professional based in India. Explore my work on Ethereum, Solana and enterprise networks.',
  },
  {
    name: 'Projects', url: '/projects/', source: 'projects',
    title: 'Projects | Shiv Sharma',
    description: 'My six pinned GitHub projects, including Article Registry, Voting App and Decentralized Drive.',
  },
  {
    name: 'Competitive Programming', url: '/CP/cp.html', source: 'competitive',
    title: 'Competitive Programming | Shiv Sharma',
    description: 'My CodeChef Long Challenge results, coding competitions and competitive programming profiles.',
  },
]

const tools = {
  solidity: 'Solidity', java: 'Java', javascript: 'JavaScript', rust: 'Rust',
  helm: 'Helm', nodejs: 'Node.js', react: 'React', hardhat: 'Hardhat',
  docker: 'Docker', kubernetes: 'Kubernetes', aws: 'AWS', git: 'Git',
}

function card({repo, name, description, tags, demo}) {
  const github = 'https://github.com/axshivam/' + repo
  return `<article class="project">
    <a class="preview" href="${demo || github}" aria-label="Open ${name}${demo ? ' demo' : ' on GitHub'}">
      <img width="360" height="208" src="/assets/projects/${repo}.svg" alt="">
    </a>
    <div class="project-heading">
      <h3><a href="${demo || github}">${name}</a></h3>
      ${demo ? `<a href="${demo}" aria-label="Live demo of ${name}"><svg aria-hidden="true"><use href="#external"/></svg></a>` : ''}
      <a href="${github}" aria-label="${name} on GitHub"><img src="/assets/icons/github.svg" width="20" height="20" alt=""></a>
    </div>
    <p>${description}</p>
    <ul>${tags.map(tag => `<li>${tag}</li>`).join('')}</ul>
  </article>`
}

const template = name => readFileSync(`_src/${name}.html`, 'utf8')
for (const page of pages) {
  const content = template('layout').replace('{{body}}', template(page.source))
  const data = {
    ...page,
    email: 'shivsharmavictory@gmail.com',
    links: pages.map(p => `<a href="${p.url}"${p === page ? ' aria-current="page"' : ''}>${p.name}</a>`).join('\n      '),
    cards: `<div class="projects">${projects.slice(0, page.source === 'home' ? 3 : 6).map(card).join('\n')}</div>`,
    skills: Object.entries(tools).map(([icon, name]) =>
      `<li><img loading="lazy" width="46" height="46" alt="" src="/assets/icons/${icon}.svg">${name}</li>`).join('\n'),
  }
  const file = '.' + page.url + (page.url.endsWith('/') ? 'index.html' : '')
  writeFileSync(file, content.replace(/{{(\w+)}}/g, (_, key) => data[key]).replace(/^ +$/gm, ''))
}
