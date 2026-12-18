import { expect, test, type Page } from '@playwright/test';

const overlap = (a: {x:number; y:number; width:number; height:number}, b: typeof a) =>
  Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x,b.x) > 1 &&
  Math.min(a.y + a.height,b.y + b.height) - Math.max(a.y,b.y) > 1;

async function open(page: Page, path = '/', blockVideo = false) {
  // No external commerce or media requests are necessary for these local tests.
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    return url.origin === 'http://127.0.0.1:4321' && !(blockVideo && /\/x50-inspection\/orbit-alpha\./.test(url.pathname)) ? route.continue() : route.abort();
  });
  await page.goto(path);
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
}

for (const [width,height] of [[1920,1080],[1440,700],[1280,720],[1024,768],[768,1024],[390,844],[320,568]]) {
  test(`homepage fits at ${width}×${height}`, async ({page}) => {
    await page.setViewportSize({width,height});
    await open(page);
    await page.getByRole('button',{name:'Jeda slideshow'}).click();
    const hero = page.locator('.hero-presidential');
    const selectors = ['.hero-main .eyebrow','.hero-main h1','.hero-copy','.hero-actions','.x50-hero-link','.hero-photo-credit','.hero-controls','.hero-foot'];
    for (let slide=0;slide<4;slide++) {
      await page.getByRole('button',{name:new RegExp(`Tampilkan foto ${slide+1}:`)}).click();
      await expect(page.locator('.hero-slide.is-active img')).toHaveJSProperty('complete', true);
      const activeImage = await page.locator('.hero-slide.is-active img').evaluate((img: HTMLImageElement) => img.naturalWidth);
      expect(activeImage).toBeGreaterThan(0);
      const boxes = await Promise.all(selectors.map(s=>hero.locator(s).boundingBox()));
      const bounds = (await hero.boundingBox())!;
      for (let i=0;i<boxes.length;i++) {
        const a=boxes[i]!; expect(a,selectors[i]).not.toBeNull();
        expect(a.y,selectors[i]).toBeGreaterThanOrEqual(bounds.y-1);
        expect(a.y+a.height,selectors[i]).toBeLessThanOrEqual(bounds.y+bounds.height+1);
        expect(a.x+a.width,selectors[i]).toBeLessThanOrEqual(width+1);
        for (let j=i+1;j<boxes.length;j++) expect(overlap(a,boxes[j]!),`${selectors[i]} intersects ${selectors[j]} at slide ${slide+1}`).toBe(false);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
    }
    const audio = page.locator('.jingle-player');
    await expect(page.locator('header .jingle-player')).toBeVisible();
    const nav = (await page.locator('header .nav').boundingBox())!;
    const audioBox = (await audio.boundingBox())!;
    expect(audioBox.x+audioBox.width).toBeLessThanOrEqual(nav.x+nav.width+1);
    expect(overlap(audioBox,(await hero.locator('.x50-hero-link').boundingBox())!)).toBe(false);
    await page.getByRole('link',{name:'Lihat X50 360°',exact:true}).click();
    await expect(page.getByRole('dialog',{name:'HARFIA X50'})).toBeVisible();
    await expect(page.getByRole('region',{name:'X50 360° · Video putar'})).toBeVisible();
  });
}

async function expectImage(page: Page, selector: string) {
  await expect.poll(async()=>page.locator(selector).evaluate((img:HTMLImageElement)=>img.complete && img.naturalWidth>0)).toBe(true);
}

test('X50 playback, seek, zoom, rear, parts, gallery and reopen', async ({page}) => {
  await open(page,'/produk?x50=putar');
  const panel = page.locator('.x50-inspection');
  await expect(panel).toBeVisible();
  // The two alpha video codecs have different support; playback must progress in the active mode.
  await panel.getByRole('button',{name:'Putar',exact:true}).click();
  const slider=panel.getByRole('slider');
  const position=()=>slider.evaluate((el:HTMLInputElement)=>Number(el.value));
  await expect.poll(position,{timeout:20000}).toBeGreaterThan(0.4);
  console.log('X50 playback:', await panel.locator('.x50-inspection-stage').evaluate(el=>{
    const v=el.querySelector('video');
    return v ? {mode:'video',src:v.currentSrc,time:v.currentTime} : {mode:'frames',src:el.querySelector('img')?.getAttribute('src')};
  }));
  await panel.getByRole('button',{name:'Jeda',exact:true}).click();
  const paused=await position();
  await expect.poll(position).toBeCloseTo(paused,0);
  await slider.press('End');
  await expect.poll(position).toBeGreaterThan(9);
  await panel.getByRole('button',{name:'Ulang',exact:true}).click();
  await expect.poll(position).toBeLessThan(5);
  await panel.getByRole('button',{name:'Jeda',exact:true}).click();
  const frames=panel.getByRole('button',{name:'Gunakan mode bingkai'});
  if(await frames.isVisible()) await frames.click();
  await expectImage(page,'.x50-inspection-stage img');
  await slider.press('Home');
  await expect(panel.locator('.x50-inspection-stage img')).toHaveAttribute('src',/frames\/00\.webp$/);
  await slider.press('End');
  await expect(panel.locator('.x50-inspection-stage img')).toHaveAttribute('src',/frames\/24\.webp$/);
  await expectImage(page,'.x50-inspection-stage img');
  await panel.getByRole('button',{name:'Zoom masuk'}).click();
  await expect(panel.getByText('150%',{exact:true})).toBeVisible();
  await panel.getByRole('button',{name:'Ukuran awal'}).click();
  await expect(panel.getByText('100%',{exact:true})).toBeVisible();
  await panel.getByRole('button',{name:'Foto belakang asli'}).click();
  await expectImage(page,'.x50-inspection-stage img');
  await expect(panel.getByRole('img',{name:'Foto asli Harfia X50 dari belakang'})).toBeVisible();
  await panel.getByRole('button',{name:'Periksa bagian'}).click();
  await expectImage(page,'.x50-inspection-map img');
  await panel.getByRole('button',{name:'Buka kap mesin',exact:true}).click();
  await expect(panel.getByRole('heading',{name:'Kap mesin terangkat'})).toBeVisible();
  await expectImage(page,'.x50-inspection-stage img');
  await panel.getByRole('button',{name:'Lihat mesin',exact:true}).click();
  await expect(panel.getByRole('heading',{name:'Mesin',exact:true})).toBeVisible();
  await expectImage(page,'.x50-inspection-stage img');
  await panel.getByRole('button',{name:'Galeri foto'}).click();
  await expect(panel).toHaveCount(0);
  await page.getByRole('button',{name:'Foto berikutnya'}).click();
  await expect(page.getByRole('img',{name:'X50, tampak depan'})).toBeVisible();
  await page.getByRole('dialog').getByRole('button',{name:'Tutup',exact:true}).click();
  await page.getByRole('button',{name:'Lihat X50 360°',exact:true}).click();
  await expect(panel).toBeVisible();
});

test('X50 automatically falls back when video codecs fail', async ({page}) => {
  await open(page,'/produk?x50=putar',true);
  const panel=page.locator('.x50-inspection');
  await expect(panel.getByText('Mode cadangan memakai bingkai transparan dari klip yang sama.')).toBeVisible({timeout:20000});
  await panel.getByRole('button',{name:'Putar',exact:true}).click();
  await expect.poll(()=>panel.getByRole('slider').evaluate((el:HTMLInputElement)=>Number(el.value))).toBeGreaterThan(0.4);
});

test('jingle header button works and video stops jingle', async ({page}) => {
  await open(page);
  const button=page.locator('.jingle-player button');
  const audio=page.locator('audio');
  if(await audio.evaluate((el:HTMLAudioElement)=>el.paused)) await button.click();
  await expect.poll(()=>audio.evaluate((el:HTMLAudioElement)=>el.paused)).toBe(false);
  await page.getByRole('button',{name:/Putar video:/}).first().click();
  await expect.poll(()=>audio.evaluate((el:HTMLAudioElement)=>el.paused)).toBe(true);
});
