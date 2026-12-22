const abas = document.getElementById("abas");
const raiz = document.getElementById("roadmap");

function montarAbas() {
  ROADMAP.forEach((t, i) => {
    const botao = document.createElement("button");
    botao.className = "aba";
    botao.type = "button";
    botao.setAttribute("role", "tab");
    botao.textContent = `${t.icone} ${t.trilha}`;
    botao.addEventListener("click", () => mostrarTrilha(i));
    abas.appendChild(botao);
  });
  mostrarTrilha(0);
}

const aulasDe = (mod) => mod.grupos.flatMap((g) => g.aulas);
const completo = (aulas) => aulas.length > 0 && aulas.every((a) => a.feito);

// Situação de um módulo, sem contar aulas
function situacao(mod, atual) {
  const aulas = aulasDe(mod);
  if (completo(aulas)) return { classe: "concluido", texto: "concluído ✓" };
  if (atual || mod.estudando) return { classe: "estudando", texto: "estudando agora" };
  if (mod.proximo) return { classe: "proximo", texto: "próximo passo 🎯" };
  if (!aulas.length) return { classe: "", texto: "em breve" };
  return { classe: "", texto: "a fazer" };
}

function mostrarTrilha(indice) {
  [...abas.children].forEach((b, i) => b.setAttribute("aria-selected", i === indice));
  const trilha = ROADMAP[indice];
  raiz.innerHTML = "";

  if (trilha.modulos.length === 0) {
    raiz.innerHTML = `<p class="muted vazio-trilha">Em breve.</p>`;
    return;
  }

  // módulo atual = o primeiro que ainda tem aula por fazer
  const atual = trilha.modulos.findIndex((m) => aulasDe(m).some((a) => !a.feito));
  // aula atual = a primeira não feita desse módulo
  const aulaAtual = atual >= 0 ? aulasDe(trilha.modulos[atual]).find((a) => !a.feito) : null;

  const fluxo = document.createElement("div");
  fluxo.className = "fluxo";
  fluxo.innerHTML = `<div class="linha"></div>`;

  const nos = [];
  const blocos = [];

  trilha.modulos.forEach((mod, i) => {
    const s = situacao(mod, i === atual);

    const no = document.createElement("button");
    no.type = "button";
    no.className = `no ${s.classe}`;
    no.setAttribute("aria-expanded", "false");
    no.style.setProperty("--cor", mod.cor || "#6b7a8c");
    no.innerHTML = `<span class="no-num">${i + 1}</span><span>${mod.modulo}<small>${s.texto}</small></span>`;
    no.addEventListener("click", () => alternar(i));
    fluxo.appendChild(no);
    nos.push(no);

    // grupos (filhos do módulo), alternando esquerda e direita
    const bloco = document.createElement("div");
    bloco.className = "ramos";
    bloco.style.setProperty("--cor", mod.cor || "#6b7a8c");
    mod.grupos.forEach((g, n) => {
      const temAtual = g.aulas.includes(aulaAtual);
      let cls = "grupo " + (n % 2 === 0 ? "esq" : "dir");
      if (completo(g.aulas)) cls += " feito";
      if (temAtual) cls += " agora";

      const el = document.createElement("div");
      el.className = cls;
      const marca = completo(g.aulas) ? "✓" : "";
      el.innerHTML = `
        <button type="button" class="grupo-topo" aria-expanded="false">
          <span class="marca">${marca}</span>
          <span class="grupo-nome">${g.nome}</span>
          <span class="seta">▾</span>
        </button>
        <ul class="grupo-aulas">
          ${g.aulas
            .map(
              (a) => `<li class="${a.feito ? "feita" : ""} ${a === aulaAtual ? "agora" : ""}">
                <span class="marca">${a.feito ? "✓" : ""}</span><span>${a.titulo}</span></li>`
            )
            .join("")}
        </ul>`;
      const topo = el.querySelector(".grupo-topo");
      topo.addEventListener("click", () => {
        const aberto = el.classList.toggle("aberto");
        topo.setAttribute("aria-expanded", aberto);
      });
      bloco.appendChild(el);
    });
    fluxo.appendChild(bloco);
    blocos.push(bloco);
  });

  // clicar no módulo abre; clicar de novo fecha. Só um aberto por vez.
  function alternar(i) {
    const vaiAbrir = !nos[i].classList.contains("ativo");
    nos.forEach((n, j) => {
      const abrir = vaiAbrir && j === i;
      n.classList.toggle("ativo", abrir);
      n.setAttribute("aria-expanded", abrir);
      blocos[j].classList.toggle("aberto", abrir && blocos[j].children.length > 0);
    });
  }

  raiz.appendChild(fluxo);
  if (atual >= 0) alternar(atual);
}

montarAbas();
