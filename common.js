document.addEventListener('DOMContentLoaded',()=>{
  const b=document.querySelector('.menu-toggle'),n=document.querySelector('.main-nav');
  if(b&&n)b.addEventListener('click',()=>{const open=n.classList.toggle('open');b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く')});
});

const FEEDBACK_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzypn9oraShQ5MjNuLyJfsiGpfOnOkDA958H_taHb49N1bOXnkBY0anytYUlcLqXiM/exec';

function createFeedbackWidget(pageTitle, pageUrl) {
  const section = document.createElement('section');
  section.className = 'feedback-box';
  section.innerHTML = `
    <p class="eyebrow">YOUR VOICE</p>
    <h3>この記事・施設情報はいかがでしたか？</h3>
    <p class="feedback-intro">皆さんの声を、サイトづくりに活かしていきます。</p>
    <div class="feedback-actions">
      <button type="button" class="feedback-button" data-feedback="helpful"><span aria-hidden="true">👍</span> 参考になった</button>
      <button type="button" class="feedback-button feedback-improve" data-feedback="improve"><span aria-hidden="true">💡</span> 改善してほしい</button>
    </div>
    <form class="feedback-form" hidden>
      <label>気になった点
        <select name="category">
          <option value="">選択してください</option>
          <option>情報が間違っている</option>
          <option>情報が不足している</option>
          <option>使いにくい・見づらい</option>
          <option>その他</option>
        </select>
      </label>
      <label>コメント（任意）
        <textarea name="comment" rows="3" maxlength="2000" placeholder="お気づきの点があればお聞かせください"></textarea>
      </label>
      <input class="feedback-honeypot" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="feedback-form-actions">
        <button type="button" class="feedback-cancel">キャンセル</button>
        <button type="submit" class="feedback-submit">送信する</button>
      </div>
    </form>
    <p class="feedback-message" role="status" aria-live="polite"></p>
  `;
  const message = section.querySelector('.feedback-message');
  const form = section.querySelector('.feedback-form');
  section.querySelector('[data-feedback="helpful"]').addEventListener('click', () => send({type:'helpful'}, section, pageTitle, pageUrl));
  section.querySelector('[data-feedback="improve"]').addEventListener('click', () => {form.hidden = false; section.querySelector('[name="category"]').focus();});
  section.querySelector('.feedback-cancel').addEventListener('click', () => {form.reset(); form.hidden = true;});
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(form);
    send({type:'improve', category:fd.get('category'), comment:fd.get('comment'), website:fd.get('website')}, section, pageTitle, pageUrl);
  });
  async function send(extra, root, title, url) {
    const buttons = root.querySelectorAll('button');
    buttons.forEach(x=>x.disabled=true);
    message.textContent='送信しています…';
    const payload = {...extra, pageTitle:title, pageUrl:url};
    try {
      await fetch(FEEDBACK_ENDPOINT, {
        method:'POST',
        mode:'no-cors',
        headers:{'Content-Type':'text/plain;charset=utf-8'},
        body:JSON.stringify(payload)
      });
      message.textContent='ご回答ありがとうございます。今後のサイト改善に活用します。';
      form.hidden=true;
    } catch(err) {
      message.textContent='送信できませんでした。時間をおいてもう一度お試しください。';
      buttons.forEach(x=>x.disabled=false);
    }
  }
  return section;
}
