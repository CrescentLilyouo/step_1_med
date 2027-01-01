from playwright.sync_api import sync_playwright
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
import shutil
class Static(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
httpd=ThreadingHTTPServer(('127.0.0.1',0),Static)
Thread(target=httpd.serve_forever,daemon=True).start()
with sync_playwright() as tool:
 b=tool.chromium.launch(executable_path=shutil.which('google-chrome'))
 p=b.new_page(viewport={'width':1280,'height':860})
 errors=[]
 p.on('pageerror',lambda err: errors.append(str(err)))
 p.set_default_timeout(12000)
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/anatomy')
 print('home',p.locator('.ar-item').count(),errors)
 assert p.locator('.ar-item').count()>=11
 p.fill('#ar-find','翼點')
 assert p.locator('#ar-results a').count()>0
 p.locator('.ar-item').nth(8).locator('a').first.click()
 p.wait_for_selector('.ar-route')
 p.locator('.ar-actions a').first.click()
 p.wait_for_selector('.ar-jump')
 p.locator('.ar-jump button').nth(1).click()
 p.locator('.memory-card summary').first.click()
 p.locator('[data-rating=ready]').first.click()
 p.locator('#mark-read').click()
 p.locator('.muscle-option input').first.check()
 p.locator('.muscle-practice button[type=submit]').click()
 assert p.locator('.muscle-practice-answer').is_visible()
 p.locator('[data-practice-reset]').click()
 assert not p.locator('.muscle-practice-answer').is_visible()
 p.locator('.ar-jump a').first.click()
 p.wait_for_selector('#quiz-submit')
 assert p.locator('.quiz-question').count()==5
 p.locator('input[name=q0][value=A]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-retry')
 print(p.locator('#quiz-score').inner_text())
 assert p.locator('.quiz-result a[href*="/topic/"]').count()>=5
 p.locator('#ar-retry').click()
 p.wait_for_function('document.querySelectorAll(".quiz-question").length===4')
 for i,k in enumerate('CDCD'):p.locator(f'input[name=q{i}][value={k}]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-check')
 print(p.locator('#quiz-score').inner_text())
 assert not p.locator('#ar-retry').count()
 p.evaluate("location.hash='#/subject/anatomy/quiz'")
 p.wait_for_selector('#quiz-start:visible')
 assert p.locator('.quiz-question').count()==5
 p.evaluate("location.hash='#/subject/anatomy'")
 p.wait_for_selector('#ar-find')
 print(p.locator('.ar-item').nth(8).inner_text())
 assert '1 / 11' in p.locator('.ar-item').nth(8).inner_text()
 p.set_viewport_size({'width':390,'height':844})
 assert p.evaluate('document.documentElement.scrollWidth')<=392
 stats=p.evaluate("""()=>{
 const fail=[],n=[];let count=0;
 for(const c of studyChapters){
 const id=c.id,base=['subject','anatomy','chapter',id];renderAnatomy(base);
 const w=()=>document.documentElement.scrollWidth;
 if(!document.querySelector('.ar-route'))fail.push([id,w()]);
 for(const t of c.topics){
 renderAnatomy([...base,'topic',t.id]);count++;
 const test=(ok,reason)=>{if(!ok)fail.push([id,t.id,reason])};
 test(!!document.querySelector('.lesson'),'body');
 if(memoryLessonChapters[id][t.id]){
 test(document.querySelectorAll('.memory-card').length===2,'cards');
 test(document.querySelectorAll('.muscle-option').length===3,'options');
 test(!!document.querySelector('img[src*="anatomy-notes"]'),'image');
 test(!!document.querySelector('.ar-jump'),'jump');
 if(w()>392)n.push([id,t.id,w()]);
 }
 for(const a of document.querySelectorAll('#content a[href*="/topic/"]')){
 let parts=a.hash.split('/');test(studyChapters.find(z=>z.id===parts[4])?.topics.some(z=>z.id===parts[6]),a.hash)
 }
 }}
 return {count,fail:fail.slice(0,12),errors:fail.length,overflow:n.slice(0,12),total:n.length}
}""")
 print(stats)
 assert not stats["errors"] and stats["count"]>=170
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/anatomy/chapter/neuro2/topic/atlas')
 p.wait_for_selector('.study-figure img')
 widths=p.locator('.study-figure img').evaluate_all("""async imgs=>Promise.all(imgs.map(async i=>{i.loading='eager';await i.decode();return i.naturalWidth}))""")
 print('neuro2 atlas',widths)
 assert len(widths)==6 and min(widths)>600
 p.evaluate("location.hash='#/subject/anatomy/quiz/neuro2'")
 p.wait_for_selector('#quiz-submit')
 assert p.locator('.quiz-question').count()==5
 for i,k in enumerate('AADCC'):p.locator(f'input[name=q{i}][value={k}]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-check')
 print('neuro2',p.locator('#quiz-score').inner_text())
 assert not p.locator('#ar-retry').count()
 assert p.locator('.quiz-result a[href*="/neuro2/topic/"]').count()>=5
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/anatomy/chapter/neuro3/topic/atlas')
 p.wait_for_selector('.study-figure img')
 widths=p.locator('.study-figure img').evaluate_all("""async imgs=>Promise.all(imgs.map(async i=>{i.loading='eager';await i.decode();return i.naturalWidth}))""")
 print('neuro3 atlas',widths)
 assert len(widths)==4 and min(widths)>600
 p.evaluate("location.hash='#/subject/anatomy/quiz/neuro3'")
 p.wait_for_selector('#quiz-submit')
 assert p.locator('.quiz-question').count()==5
 for i,k in enumerate('CBABA'):p.locator(f'input[name=q{i}][value={k}]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-retry')
 print('neuro3',p.locator('#quiz-score').inner_text())
 assert p.locator('.quiz-result a[href*="/neuro3/topic/"]').count()>=5
 p.locator('#ar-retry').click()
 p.wait_for_function('document.querySelectorAll(".quiz-question").length===1')
 p.locator('input[name=q0][value=B]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-check')
 print('neuro3 retry',p.locator('#quiz-score').inner_text())
 assert not p.locator('#ar-retry').count()
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/anatomy/chapter/neuro4/topic/atlas')
 p.wait_for_selector('.study-figure img')
 widths=p.locator('.study-figure img').evaluate_all("""async imgs=>Promise.all(imgs.map(async i=>{i.loading='eager';await i.decode();return i.naturalWidth}))""")
 print('neuro4 atlas',widths)
 assert len(widths)==7 and min(widths)>600
 p.evaluate("location.hash='#/subject/anatomy/quiz/neuro4'")
 p.wait_for_selector('#quiz-submit')
 assert p.locator('.quiz-question').count()==5
 for i,k in enumerate('DBCCA'):p.locator(f'input[name=q{i}][value={k}]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-retry')
 print('neuro4',p.locator('#quiz-score').inner_text())
 assert p.locator('.quiz-result a[href*="/neuro4/topic/"]').count()>=5
 p.locator('#ar-retry').click()
 p.wait_for_function('document.querySelectorAll(".quiz-question").length===1')
 p.locator('input[name=q0][value=B]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-check')
 print('neuro4 retry',p.locator('#quiz-score').inner_text())
 assert not p.locator('#ar-retry').count()
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/anatomy/chapter/neuro5/topic/atlas')
 p.wait_for_selector('.study-figure img')
 widths=p.locator('.study-figure img').evaluate_all("""async imgs=>Promise.all(imgs.map(async i=>{i.loading='eager';await i.decode();return i.naturalWidth}))""")
 print('neuro5 atlas',widths)
 assert len(widths)==4 and min(widths)>600
 p.evaluate("location.hash='#/subject/anatomy/quiz/neuro5'")
 p.wait_for_selector('#quiz-submit')
 assert p.locator('.quiz-question').count()==5
 for i,k in enumerate('ADDBC'):p.locator(f'input[name=q{i}][value={k}]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-retry')
 print('neuro5',p.locator('#quiz-score').inner_text())
 assert p.locator('.quiz-result a[href*="/neuro5/topic/"]').count()>=5
 p.locator('#ar-retry').click()
 p.wait_for_function('document.querySelectorAll(".quiz-question").length===1')
 p.locator('input[name=q0][value=A]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-check')
 print('neuro5 retry',p.locator('#quiz-score').inner_text())
 assert not p.locator('#ar-retry').count()
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/anatomy/chapter/neuro6/topic/atlas')
 p.wait_for_selector('.study-figure img')
 widths=p.locator('.study-figure img').evaluate_all("""async imgs=>Promise.all(imgs.map(async i=>{i.loading='eager';await i.decode();return i.naturalWidth}))""")
 print('neuro6 atlas',widths)
 assert len(widths)==7 and min(widths)>600
 p.evaluate("location.hash='#/subject/anatomy/quiz/neuro6'")
 p.wait_for_selector('#quiz-submit')
 assert p.locator('.quiz-question').count()==5
 for i,k in enumerate('DABBA'):p.locator(f'input[name=q{i}][value={k}]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-retry')
 print('neuro6',p.locator('#quiz-score').inner_text())
 assert p.locator('.quiz-result a[href*="/neuro6/topic/"]').count()>=5
 p.locator('#ar-retry').click()
 p.wait_for_function('document.querySelectorAll(".quiz-question").length===1')
 p.locator('input[name=q0][value=D]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-check')
 print('neuro6 retry',p.locator('#quiz-score').inner_text())
 assert not p.locator('#ar-retry').count()
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/anatomy/chapter/neuro7/topic/atlas')
 p.wait_for_selector('.study-figure img')
 widths=p.locator('.study-figure img').evaluate_all("""async imgs=>Promise.all(imgs.map(async i=>{i.loading='eager';await i.decode();return i.naturalWidth}))""")
 print('neuro7 atlas',widths)
 assert len(widths)==6 and min(widths)>600
 p.evaluate("location.hash='#/subject/anatomy/quiz/neuro7'")
 p.wait_for_selector('#quiz-submit')
 assert p.locator('.quiz-question').count()==5
 for i,k in enumerate('DBCBA'):p.locator(f'input[name=q{i}][value={k}]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-retry')
 print('neuro7',p.locator('#quiz-score').inner_text())
 assert p.locator('.quiz-result a[href*="/neuro7/topic/"]').count()>=5
 p.locator('#ar-retry').click()
 p.wait_for_function('document.querySelectorAll(".quiz-question").length===1')
 p.locator('input[name=q0][value=D]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-check')
 print('neuro7 retry',p.locator('#quiz-score').inner_text())
 assert not p.locator('#ar-retry').count()
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/anatomy/chapter/neuro8/topic/atlas')
 p.wait_for_selector('.study-figure img')
 widths=p.locator('.study-figure img').evaluate_all("""async imgs=>Promise.all(imgs.map(async i=>{i.loading='eager';await i.decode();return i.naturalWidth}))""")
 print('neuro8 atlas',widths)
 assert len(widths)==7 and min(widths)>600
 p.evaluate("location.hash='#/subject/anatomy/quiz/neuro8'")
 p.wait_for_selector('#quiz-submit')
 assert p.locator('.quiz-question').count()==5
 for i,k in enumerate('CACDA'):p.locator(f'input[name=q{i}][value={k}]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-retry')
 print('neuro8',p.locator('#quiz-score').inner_text())
 assert p.locator('.quiz-result a[href*="/neuro8/topic/"]').count()>=5
 p.locator('#ar-retry').click()
 p.wait_for_function('document.querySelectorAll(".quiz-question").length===1')
 p.locator('input[name=q0][value=C]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-check')
 print('neuro8 retry',p.locator('#quiz-score').inner_text())
 assert not p.locator('#ar-retry').count()
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/anatomy/chapter/neuro9/topic/atlas')
 p.wait_for_selector('.study-figure img')
 widths=p.locator('.study-figure img').evaluate_all("""async imgs=>Promise.all(imgs.map(async i=>{i.loading='eager';await i.decode();return i.naturalWidth}))""")
 print('neuro9 atlas',widths)
 assert len(widths)==5 and min(widths)>600
 p.evaluate("location.hash='#/subject/anatomy/quiz/neuro9'")
 p.wait_for_selector('#quiz-submit')
 assert p.locator('.quiz-question').count()==5
 for i,k in enumerate('BBBCA'):p.locator(f'input[name=q{i}][value={k}]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-retry')
 print('neuro9',p.locator('#quiz-score').inner_text())
 assert p.locator('.quiz-result a[href*="/neuro9/topic/"]').count()>=5
 p.locator('#ar-retry').click()
 p.wait_for_function('document.querySelectorAll(".quiz-question").length===1')
 p.locator('input[name=q0][value=B]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-check')
 print('neuro9 retry',p.locator('#quiz-score').inner_text())
 assert not p.locator('#ar-retry').count()
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/anatomy/chapter/neuro10/topic/atlas')
 p.wait_for_selector('.study-figure img')
 widths=p.locator('.study-figure img').evaluate_all("""async imgs=>Promise.all(imgs.map(async i=>{i.loading='eager';await i.decode();return i.naturalWidth}))""")
 print('neuro10 atlas',widths)
 assert len(widths)==4 and min(widths)>600
 p.evaluate("location.hash='#/subject/anatomy/quiz/neuro10'")
 p.wait_for_selector('#quiz-submit')
 assert p.locator('.quiz-question').count()==5
 for i,k in enumerate('AACAB'):p.locator(f'input[name=q{i}][value={k}]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-retry')
 print('neuro10',p.locator('#quiz-score').inner_text())
 assert p.locator('.quiz-result a[href*="/neuro10/topic/"]').count()>=5
 p.locator('#ar-retry').click()
 p.wait_for_function('document.querySelectorAll(".quiz-question").length===1')
 p.locator('input[name=q0][value=C]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-check')
 print('neuro10 retry',p.locator('#quiz-score').inner_text())
 assert not p.locator('#ar-retry').count()
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/histology')
 p.locator('a[href="#/subject/anatomy/chapter/hist1"]').first.click()
 p.wait_for_selector('.ar-route')
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/anatomy/chapter/hist1/topic/atlas')
 p.wait_for_selector('.study-figure img')
 widths=p.locator('.study-figure img').evaluate_all("""async imgs=>Promise.all(imgs.map(async i=>{i.loading='eager';await i.decode();return i.naturalWidth}))""")
 print('hist1 atlas',widths)
 assert len(widths)==9 and min(widths)>600
 p.evaluate("location.hash='#/subject/anatomy/quiz/hist1'")
 p.wait_for_selector('#quiz-submit')
 assert p.locator('.quiz-question').count()==5
 for i,k in enumerate('CDCDB'):p.locator(f'input[name=q{i}][value={k}]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-retry')
 print('hist1',p.locator('#quiz-score').inner_text())
 assert p.locator('.quiz-result a[href*="/hist1/topic/"]').count()>=5
 p.locator('#ar-retry').click()
 p.wait_for_function('document.querySelectorAll(".quiz-question").length===1')
 p.locator('input[name=q0][value=A]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-check')
 print('hist1 retry',p.locator('#quiz-score').inner_text())
 assert not p.locator('#ar-retry').count()
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/histology')
 p.locator('a[href="#/subject/anatomy/chapter/hist2"]').first.click()
 p.wait_for_selector('.ar-route')
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/anatomy/chapter/hist2/topic/atlas')
 p.wait_for_selector('.study-figure img')
 widths=p.locator('.study-figure img').evaluate_all("""async imgs=>Promise.all(imgs.map(async i=>{i.loading='eager';await i.decode();return i.naturalWidth}))""")
 print('hist2 atlas',widths)
 assert len(widths)==6 and min(widths)>600
 p.evaluate("location.hash='#/subject/anatomy/quiz/hist2'")
 p.wait_for_selector('#quiz-submit')
 assert p.locator('.quiz-question').count()==5
 for i,k in enumerate('ABCDA'):p.locator(f'input[name=q{i}][value={k}]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-retry')
 print('hist2',p.locator('#quiz-score').inner_text())
 assert p.locator('.quiz-result a[href*="/hist2/topic/"]').count()>=5
 p.locator('#ar-retry').click()
 p.wait_for_function('document.querySelectorAll(".quiz-question").length===1')
 p.locator('input[name=q0][value=C]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-check')
 print('hist2 retry',p.locator('#quiz-score').inner_text())
 assert not p.locator('#ar-retry').count()
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/histology')
 p.locator('a[href="#/subject/anatomy/chapter/hist3"]').first.click()
 p.wait_for_selector('.ar-route')
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/anatomy/chapter/hist3/topic/atlas')
 p.wait_for_selector('.study-figure img')
 widths=p.locator('.study-figure img').evaluate_all("""async imgs=>Promise.all(imgs.map(async i=>{i.loading='eager';await i.decode();return i.naturalWidth}))""")
 print('hist3 atlas',widths)
 assert len(widths)==5 and min(widths)>600
 p.evaluate("location.hash='#/subject/anatomy/quiz/hist3'")
 p.wait_for_selector('#quiz-submit')
 assert p.locator('.quiz-question').count()==5
 for i,k in enumerate('AADDA'):p.locator(f'input[name=q{i}][value={k}]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-retry')
 print('hist3',p.locator('#quiz-score').inner_text())
 assert p.locator('.quiz-result a[href*="/hist3/topic/"]').count()>=5
 p.locator('#ar-retry').click()
 p.wait_for_function('document.querySelectorAll(".quiz-question").length===1')
 p.locator('input[name=q0][value=B]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-check')
 print('hist3 retry',p.locator('#quiz-score').inner_text())
 assert not p.locator('#ar-retry').count()
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/histology')
 p.locator('a[href="#/subject/anatomy/chapter/hist4"]').first.click()
 p.wait_for_selector('.ar-route')
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/anatomy/chapter/hist4/topic/atlas')
 p.wait_for_selector('.study-figure img')
 widths=p.locator('.study-figure img').evaluate_all("""async imgs=>Promise.all(imgs.map(async i=>{i.loading='eager';await i.decode();return i.naturalWidth}))""")
 print('hist4 atlas',widths)
 assert len(widths)==4 and min(widths)>600
 p.evaluate("location.hash='#/subject/anatomy/quiz/hist4'")
 p.wait_for_selector('#quiz-submit')
 assert p.locator('.quiz-question').count()==5
 for i,k in enumerate('ABACA'):p.locator(f'input[name=q{i}][value={k}]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-retry')
 print('hist4',p.locator('#quiz-score').inner_text())
 assert p.locator('.quiz-result a[href*="/hist4/topic/"]').count()>=5
 p.locator('#ar-retry').click()
 p.wait_for_function('document.querySelectorAll(".quiz-question").length===1')
 p.locator('input[name=q0][value=C]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-check')
 print('hist4 retry',p.locator('#quiz-score').inner_text())
 assert not p.locator('#ar-retry').count()
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/embryology')
 p.wait_for_selector('.ar-filters')
 assert p.locator('.ar-item:visible').count()==1
 p.fill('#ar-find','絨毛')
 assert p.locator('#ar-results a').count()>0
 p.locator('[data-filter="histology"]').click()
 assert p.locator('.ar-item:visible').count()==4
 assert not p.locator('#ar-results a:not([href*="/hist"])').count()
 p.locator('[data-filter="embryology"]').click()
 p.fill('#ar-find','')
 p.locator('a[href="#/subject/anatomy/chapter/embryo1"]').first.click()
 p.wait_for_selector('.ar-route')
 p.goto(f'http://127.0.0.1:{httpd.server_port}/index.html#/subject/anatomy/chapter/embryo1/topic/atlas')
 p.wait_for_selector('.study-figure img')
 widths=p.locator('.study-figure img').evaluate_all("""async imgs=>Promise.all(imgs.map(async i=>{i.loading='eager';await i.decode();return i.naturalWidth}))""")
 print('embryo1 atlas',widths)
 assert len(widths)==7 and min(widths)>600
 p.evaluate("location.hash='#/subject/anatomy/quiz/embryo1'")
 p.wait_for_selector('#quiz-submit')
 assert p.locator('.quiz-question').count()==5
 for i,k in enumerate('ADCCA'):p.locator(f'input[name=q{i}][value={k}]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-retry')
 print('embryo1',p.locator('#quiz-score').inner_text())
 assert p.locator('.quiz-result a[href*="/embryo1/topic/"]').count()>=5
 p.locator('#ar-retry').click()
 p.wait_for_function('document.querySelectorAll(".quiz-question").length===1')
 p.locator('input[name=q0][value=D]').check()
 p.locator('#quiz-submit').click()
 p.wait_for_selector('#ar-check')
 print('embryo1 retry',p.locator('#quiz-score').inner_text())
 assert not p.locator('#ar-retry').count()
 print('errors',errors[:6]);assert not errors
 b.close()
httpd.shutdown()
