export default /* css */ `
* {
  box-sizing: border-box;
}
:root {
  --bg: white;
  --fg: #1a1a1a;
  --muted: #667085;
  --accent: #6941c6;
  --line: #eaecf0;
}
[data-theme="dark"] {
  --bg: #090d1f;
  --fg: white;
  --muted: #c0c5d0;
  --accent: #905bff;
  --line: #ffffff57;
}
:root:not([data-theme="dark"]) .dark,
[data-theme="dark"] .light {
  display: none;
}
body {
  margin: auto;
  width: min(1216px, 100% - 64px);
  font:
    16px/24px Inter,
    sans-serif;
  background: var(--bg);
  color: var(--fg);
  font-optical-sizing: none;
}
h1,
h2,
h3,
p,
ul {
  margin: 0;
}
a {
  color: inherit;
  text-decoration: none;
}
button,
input {
  font: inherit;
}
button {
  background: none;
  border: 0;
  padding: 0;
  color: inherit;
  cursor: pointer;
}
img {
  display: block;
  max-width: 100%;
}
header,
nav,
footer,
.switch span,
.pager,
.pager > * {
  display: flex;
  align-items: center;
}
header,
footer {
  font-size: 20px;
}
header {
  height: 125px;
  justify-content: space-between;
  padding-bottom: 5px;
}
.brand,
h2,
h3,
small {
  font-weight: 600;
}
nav {
  gap: 30px;
}
nav a {
  line-height: 34px;
}
nav a:hover,
footer a:hover,
.card:hover h3 {
  text-decoration: underline;
  text-underline-offset: 5px;
}
nav a[aria-current]:not(:first-child),
[data-theme="dark"] nav a[aria-current] {
  font-weight: 700;
  box-shadow: 0 1px;
}
.switch {
  border-radius: 22px;
  background: #090d1f;
  padding: 8px 16px;
  margin-left: -8px;
}
.switch span {
  gap: 16px;
}
[data-theme="dark"] .switch {
  background: white;
}
.switch img {
  border-radius: 50%;
  background: white;
}
.switch img:first-child {
  background: #090d1f;
}
.menu {
  display: none;
}
footer {
  gap: 14px;
  padding: 30px 0;
}
section {
  padding: 30px 0;
}
.hero {
  margin: 15px 0 30px;
  font-size: min(243.8px, calc((100vw - 64px) * 0.20049));
  line-height: 1.21;
  text-align: center;
  white-space: nowrap;
  box-shadow:
    inset 0 1px #00000057,
    inset 0 -1px #00000057;
}
[data-theme="dark"] .hero,
.hero.projects,
.hero.about {
  margin-top: 30px;
  box-shadow:
    inset 0 1px var(--muted),
    inset 0 -1px var(--muted);
}
.hero.projects {
  font-size: min(227px, calc((100vw - 64px) * 0.18667));
}
.hero.about {
  font-size: min(224px, calc((100vw - 64px) * 0.1842));
}
h2,
h3 {
  font-size: 24px;
  line-height: 32px;
}
h2 {
  margin-bottom: 32px;
}
.grid,
.recent,
.gallery,
.stack,
.detail {
  display: grid;
  gap: 32px;
}
.recent,
.gallery {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  row-gap: 48px;
}
.card {
  display: flex;
  flex-direction: column;
  gap: 32px;
  min-width: 0;
}
.cover {
  width: 100%;
  height: 240px;
  object-fit: cover;
}
.lead .cover {
  height: 228px;
}
.compact,
.wide {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 24px;
  align-content: start;
}
.compact .cover {
  height: 200px;
}
.compact .copy p {
  margin-top: 8px;
}
.compact .copy h3 {
  margin-top: 12px;
}
.compact h3 {
  font-size: 18px;
  line-height: 28px;
  margin-top: 8px;
}
.wide {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px;
}
.wide .crop {
  height: 246px;
}
small {
  display: block;
  color: var(--accent);
  font-size: 14px;
  line-height: 20px;
}
.copy h3 {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}
.copy small + h3 {
  margin-top: 12px;
}
.copy h3 span {
  flex: none;
  padding-top: 4px;
}
.copy p {
  margin: 12px 0 24px;
}
p,
ul,
figcaption {
  color: var(--muted);
}
.tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  font:
    500 14px/20px Inter,
    sans-serif;
}
.tags span {
  padding: 2px 10px;
  border-radius: 16px;
  background: #f9f5ff;
  color: #6941c6;
}
.tags
  :is(
    [data-color="Research"],
    [data-color="Branding"],
    [data-color="Collaboration"]
  ) {
  background: #eef4ff;
  color: #3538cd;
}
.tags
  :is(
    [data-color="Presentation"],
    [data-color="Interface"],
    [data-color="Identity"],
    [data-color="Tools"]
  ) {
  background: #fdf2fa;
  color: #c11574;
}
.tags :is([data-color="Management"], [data-color="Customer Success"]) {
  background: #f8f9fc;
  color: #363f72;
}
.tags [data-color="Product"] {
  background: #f0f9ff;
  color: #026aa2;
}
.tags [data-color="Frameworks"] {
  background: #fff6ed;
  color: #c4320a;
}
.tags [data-color="Software Development"] {
  background: #ecfdf3;
  color: #027a48;
}
.tags [data-color="SaaS"] {
  background: #fff1f3;
  color: #c01048;
}
.pager {
  padding: 20px 0 30px;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 14px;
  font-weight: 500;
}
.pager > * {
  gap: 8px;
  min-width: 40px;
  height: 40px;
  justify-content: center;
}
.pager > :first-child {
  margin-right: auto;
}
.pager > :last-child {
  margin-left: auto;
}
.pager [aria-current],
.pager a:hover {
  background: #f9f5ff;
  color: #7f56d9;
  border-radius: 8px;
}
.gallery .card:nth-child(3) {
  grid-column: 1/-1;
}
.gallery .cover {
  height: auto;
  aspect-ratio: 592/330;
}
.gallery .card:nth-child(3) img.cover,
.bio img {
  height: auto;
  aspect-ratio: 1216/556;
}
.gallery .card:nth-child(n + 4) .cover {
  aspect-ratio: 592/378;
}
.bio h2 {
  margin: 32px 0 12px;
}
ul {
  padding-left: 24px;
}
.signup {
  text-align: center;
}
.signup small {
  font-size: 16px;
  line-height: 24px;
}
.signup h1,
.story h1 {
  font-size: 36px;
  line-height: 44px;
  font-weight: 600;
}
.signup h1 {
  font-size: 48px;
  line-height: 60px;
  margin: 12px 0 24px;
}
.signup p {
  max-width: 768px;
  font-size: 20px;
  line-height: 30px;
  margin: auto;
}
form {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px 16px;
  max-width: 494px;
  margin: 40px auto 0;
  text-align: left;
}
input,
form button {
  border-radius: 8px;
  border: 1px solid #d0d5dd;
  padding: 11px 16px;
  min-width: 0;
}
form button {
  background: #7f56d9;
  border-color: #7f56d9;
  color: white;
  font-weight: 500;
  padding-inline: 20px;
}
details,
output {
  grid-column: 1/-1;
  font-size: 14px;
  line-height: 20px;
  color: var(--muted);
}
summary {
  list-style: none;
  cursor: pointer;
}
output:empty {
  display: none;
}
.detail {
  max-width: 1152px;
  margin: auto;
  grid-template-columns: 342px minmax(0, 778px);
  justify-content: space-between;
}
aside .card {
  margin-bottom: 32px;
}
aside .card:first-of-type .cover {
  height: 204px;
}
aside .card:nth-of-type(2) .cover,
aside .card:nth-of-type(3) .cover {
  height: 228px;
}
.story > * + * {
  margin-top: 12px;
}
.story h1,
.story h1 + img,
.story .tags {
  margin-top: 32px;
}
.story > img {
  width: 100%;
  object-fit: cover;
}
.story h3 {
  font-size: 18px;
  line-height: 24px;
}
.story figcaption {
  font-weight: 700;
}
.story h3 + p {
  margin-top: 16px;
}
figcaption {
  max-width: 568px;
  text-align: center;
  margin-inline: auto;
}
.crop {
  overflow: hidden;
  position: relative;
}
.crop img {
  position: absolute;
  width: 100%;
  height: 239.06%;
  top: -1.64%;
}
.story .crop {
  aspect-ratio: 778/426;
  margin: 32px 0;
}
.story .crop ~ p:first-of-type {
  font-weight: 400;
}
.story .crop ~ p:nth-of-type(3) {
  max-width: 567px;
  text-align: center;
  margin-inline: auto;
}
.story h1 {
  font-weight: 700;
  line-height: 1;
}
@media (min-width: 1200px) {
  [data-theme="dark"] .hero:not(.projects, .about) {
    margin-top: 25px;
  }
}
@media (max-width: 1199px) {
  .lead {
    gap: 24px;
  }
  .recent {
    grid-template-columns: 1fr;
  }
  .wide .copy p {
    margin-top: 8px;
  }
  .wide .copy h3 {
    margin-top: 4px;
  }
  .wide {
    display: flex;
    gap: 24px;
  }
  .wide .crop {
    height: 188px;
  }
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 29px 16px;
  }
  header,
  footer {
    font-size: 16px;
  }
  header {
    height: 110px;
    margin-inline: -12px;
    padding: 0;
  }
  .hero,
  [data-theme="dark"] .hero,
  .hero.projects,
  .hero.about {
    margin: 0 -32px 30px;
    font-size: 19.28vw;
  }
  .hero.projects,
  .hero.about {
    font-size: 18vw;
  }
  .detail {
    grid-template-columns: 30% 1fr;
  }
}
@media (max-width: 740px) {
  header {
    height: 72px;
    font-size: 18px;
  }
  .menu {
    display: block;
  }
  :root:not([data-theme="dark"]) .menu img {
    filter: invert(1);
  }
  nav {
    display: none;
  }
  body:has(.open) {
    overflow: hidden;
  }
  .open,
  .open nav {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .open {
    position: fixed;
    inset: 0;
    margin: 0;
    height: 100dvh;
    background: var(--bg);
    z-index: 5;
    gap: 54px;
  }
  [data-theme="dark"] .open {
    background: #121212;
  }
  .open .menu {
    position: absolute;
    bottom: 20px;
  }
  .open .switch {
    margin: 0;
  }
  .hero,
  [data-theme="dark"] .hero {
    margin-top: 20px;
    font-size: 18.46vw;
  }
  .hero.projects,
  .hero.about {
    font-size: 17vw;
  }
  .grid,
  .gallery,
  .detail {
    grid-template-columns: 1fr;
  }
  .grid {
    gap: 21.2px;
  }
  .compact {
    display: flex;
  }
  .compact .cover {
    max-width: 320px;
  }
  .extended {
    display: none;
  }
  .wide .crop {
    height: 200px;
  }
  .wide .crop img {
    height: 161.92%;
    top: -0.96%;
  }
  .wide .copy p,
  .wide .copy h3 {
    margin-top: 12px;
  }
  .tags {
    gap: 6px;
  }
  footer {
    flex-direction: column;
    font-size: 20px;
    gap: 14px;
    padding-bottom: 39px;
  }
  footer span {
    order: 1;
  }
  .pager {
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    padding-top: 0;
    border: 0;
  }
  .pager > :first-child,
  .pager > :last-child {
    height: 40px;
  }
  .grid .tags {
    column-gap: 4px;
  }
  .grid .tags span {
    padding-inline: 8px;
  }
  .grid .tags span:nth-child(3):last-child[data-color="Presentation"] {
    display: none;
  }
  .pager > :first-child,
  .pager > :last-child {
    width: 100%;
    margin: 0;
  }
  .pager > :last-child {
    order: 1;
  }
  .signup h1,
  .story h1 {
    font-size: 32px;
    line-height: 40px;
  }
  form {
    display: flex;
    flex-direction: column;
  }
  aside {
    order: 1;
  }
}
`
