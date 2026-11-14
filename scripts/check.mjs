import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const match of html.matchAll(/(?:src|href)="((?:assets|css|js)\/[^"]+)"/g)){
  if(!fs.existsSync(path.join(root,match[1])))throw new Error('Missing asset: '+match[1]);
}
const context={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'js/translations.js'),'utf8'),context,{timeout:2000});
for(const lang of ['en','fr']){
  if(Object.keys(context.window.PortfolioLocales[lang]||{}).length<200)throw new Error('Missing translations: '+lang);
}
if(!context.window.PortfolioLocales.en.homeIntro.includes("This is more than a résumé — it's the story behind the work."))throw new Error('Homepage copy changed');
if(!html.includes('mailto:romain.r.ollivier@gmail.com'))throw new Error('Email link missing');
if(!html.includes('tel:+33666746406'))throw new Error('Phone link missing');
console.log('Portfolio checks passed');
