// Makes public/og.png and public/bruno-silva-cv.pdf from the built site.
// Run `npm run build`, then `npm run assets`.
// Needs Playwright: `npm install --no-save playwright`.
const { chromium } = require('playwright')

const port = 4329
const url = `http://localhost:${port}`

async function main() {
  const { preview } = await import('astro')
  const server = await preview({ server: { port }, logLevel: 'error' })
  const browser = await chromium.launch()
  try {
    const cv = await browser.newPage()
    await cv.goto(url + '/cv/', { waitUntil: 'networkidle' })
    await cv.pdf({ path: 'public/bruno-silva-cv.pdf', preferCSSPageSize: true, tagged: true })

    const og = await browser.newPage({ viewport: { width: 1200, height: 630 } })
    await og.goto(url + '/about/', { waitUntil: 'networkidle' })
    await og.evaluate(() => {
      const photo = document.querySelector('.me img').currentSrc
      document.body.innerHTML = `
        <div style="display:grid;grid-template-columns:1fr 440px;height:630px;background:#f49e0b;color:#1a1206">
          <div style="display:flex;flex-direction:column;justify-content:space-between;padding:56px">
            <div style="font-size:200px;line-height:.86;letter-spacing:-.012em;font-weight:600;font-stretch:75%">Bruno<br>Silva</div>
            <div style="font-size:36px;line-height:1.2">Senior software engineer, London</div>
          </div>
          <img src="${photo}" style="width:440px;height:630px;object-fit:cover;object-position:center 20%">
        </div>`
    })
    await og.waitForTimeout(400)
    await og.screenshot({ path: 'public/og.png' })
  } finally {
    await browser.close()
    await server.stop()
  }
}
main()
