/* Como citar — usado pelo mapa (janela) e pela página sobre.html.
   Dados copiados do registro no Zenodo: https://zenodo.org/records/24196310
   Ao publicar uma versão nova (novo DOI), atualize só o objeto CITE. */
'use strict';
(() => {
  const CITE = {
    autorAbnt: 'VIANA, Shaiane', autorApa: 'Viana, S.', autorCompleto: 'Viana, Shaiane', autorIeee: 'S. Viana',
    autorNome: 'Shaiane Viana', afiliacao: 'FAUUSP · LABAUT',
    titulo: 'shaianeviana/alvaras: Alvaras – First public release',
    versao: 'v1.0.0', ano: 2026, publicado: { d: 13, m: 11 }, editora: 'Zenodo',
    doi: '10.5281/zenodo.24196310',          // esta versão
    doiConceito: '10.5281/zenodo.24196309',  // todas as versões (sempre a mais recente)
    orcid: '0000-0003-0835-4674', licenca: 'CC BY 4.0',
    licencaUrl: 'https://creativecommons.org/licenses/by/4.0/deed.pt-br',
    registro: 'https://zenodo.org/records/24196310',
    codigo: 'https://github.com/shaianeviana/alvaras',
    site: 'https://alvaras.vercel.app',
  };
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MES_PT = ['jan.', 'fev.', 'mar.', 'abr.', 'maio', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];
  const MES_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const MES_EN3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  /* cada estilo: nome, HTML (negrito/itálico da norma) e texto puro para copiar; data de acesso = hoje */
  function estilos() {
    const url = `https://doi.org/${CITE.doi}`, t = esc(CITE.titulo);
    const h = new Date(), d = h.getDate(), m = h.getMonth(), y = h.getFullYear();
    const lista = [
      ['ABNT (NBR 6023:2018)',
        `${CITE.autorAbnt}. <b>${t}</b>. Versão ${CITE.versao}. [<i>S. l.</i>]: ${CITE.editora}, ${CITE.ano}. DOI: ${CITE.doi}. Disponível em: ${url}. Acesso em: ${d} ${MES_PT[m]} ${y}.`],
      ['APA (7ª edição)',
        `${CITE.autorApa} (${CITE.ano}). <i>${t}</i> (Version ${CITE.versao}) [Computer software]. ${CITE.editora}. ${url}`],
      ['Chicago (autor-data)',
        `${CITE.autorCompleto}. ${CITE.ano}. “${t}.” Version ${CITE.versao}. ${CITE.editora}. ${url}.`],
      ['Harvard',
        `${CITE.autorApa.replace(/\.$/, '')} (${CITE.ano}) <i>${t}</i> (Version ${CITE.versao}) [Software]. ${CITE.editora}. Available at: ${url} (Accessed: ${d} ${MES_EN[m]} ${y}).`],
      ['Vancouver',
        `Viana S. ${t} [Internet]. Version ${CITE.versao}. ${CITE.editora}; ${CITE.ano} [cited ${y} ${MES_EN3[m]} ${d}]. Available from: ${url}`],
      ['IEEE',
        `${CITE.autorIeee}, “${t},” version ${CITE.versao}, ${CITE.editora}, ${MES_EN3[CITE.publicado.m - 1]}. ${CITE.publicado.d}, ${CITE.ano}. doi: ${CITE.doi}.`],
      ['BibTeX', null,
        `@software{viana_${CITE.ano}_${CITE.doi.split('.').pop()},\n  author    = {${CITE.autorCompleto}},\n  title     = {${CITE.titulo.replace('–', '--')}},\n  year      = {${CITE.ano}},\n  month     = nov,\n  publisher = {${CITE.editora}},\n  version   = {${CITE.versao}},\n  doi       = {${CITE.doi}},\n  url       = {${url}}\n}`],
    ];
    return lista.map(([nome, html, raw]) => ({ nome, html, texto: raw ?? html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&') }));
  }

  async function copiar(texto, btn) {
    try { await navigator.clipboard.writeText(texto); }
    catch (e) { // sem permissão de área de transferência
      const ta = document.createElement('textarea'); ta.value = texto; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e2) { /* nada */ }
      ta.remove();
    }
    const old = btn.textContent; btn.textContent = 'Copiado'; setTimeout(() => (btn.textContent = old), 1500);
  }

  /* desenha a lista de referências dentro de `el` */
  function render(el) {
    el.innerHTML = '';
    for (const s of estilos()) {
      const box = document.createElement('section'); box.className = 'cit';
      const head = document.createElement('div'); head.className = 'cit-h';
      const nome = document.createElement('h3'); nome.textContent = s.nome;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost'; b.textContent = 'Copiar';
      b.setAttribute('aria-label', `Copiar referência ${s.nome}`);
      b.onclick = () => copiar(s.texto, b);
      head.append(nome, b);
      const corpo = document.createElement(s.html ? 'p' : 'pre');
      if (s.html) corpo.innerHTML = s.html; else corpo.textContent = s.texto;
      box.append(head, corpo);
      el.appendChild(box);
    }
  }

  function metaHTML() {
    return `${esc(CITE.autorNome)} · <a href="https://orcid.org/${CITE.orcid}" target="_blank" rel="noopener">ORCID ${CITE.orcid}</a><br>`
      + `Versão ${CITE.versao} · ${CITE.publicado.d}/${CITE.publicado.m}/${CITE.ano} · ${CITE.editora} · licença ${CITE.licenca}`;
  }

  window.Citar = { CITE, estilos, copiar, render, metaHTML };
})();
