(() => {
  const app = document.querySelector('#app');
  const learningModule = window.AINBaseModule;

  if (learningModule) {
    learningModule.render(app);
    return;
  }

  document.title = '학습 화면을 불러오지 못했어요 | AIN';
  app.innerHTML = `
    <main class="not-found">
      <span class="eyebrow">AIN LEARNING AREA</span>
      <h1>학습 화면을 불러오지 못했어요.</h1>
      <p>페이지를 다시 열어 주세요.</p>
      <a class="button button-primary" href="./base.html">다시 열기</a>
    </main>`;
})();
