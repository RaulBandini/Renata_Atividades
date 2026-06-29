function marcarPaginaAtiva() {
  const paginaAtual = window.location.pathname.split('/').pop() || 'index.html';
  const linksDoMenu = document.querySelectorAll('.menu-lista a');

  linksDoMenu.forEach(function(link) {
    const destino = link.getAttribute('href');

    if (destino === paginaAtual) {
      link.classList.add('pagina-ativa');
    } else {
      link.classList.remove('pagina-ativa');
    }
  });
}

function configurarMenuMobile() {
  const botao = document.querySelector('.botao-menu');
  const menuLista = document.querySelector('.menu-lista');

  if (!botao || !menuLista) return;

  botao.addEventListener('click', function() {
    menuLista.classList.toggle('aberto');
  });

  const linksDoMenu = document.querySelectorAll('.menu-lista a');
  linksDoMenu.forEach(function(link) {
    link.addEventListener('click', function() {
      menuLista.classList.remove('aberto');
    });
  });
}

function configurarFiltroProjetos() {
  const botoesDeFilfro = document.querySelectorAll('.botao-filtro');
  const cartoesDeProjeto = document.querySelectorAll('.cartao-projeto');

  if (botoesDeFilfro.length === 0) return;

  botoesDeFilfro.forEach(function(botao) {
    botao.addEventListener('click', function() {

      botoesDeFilfro.forEach(function(b) {
        b.classList.remove('ativo');
      });
      botao.classList.add('ativo');

      const filtroEscolhido = botao.dataset.filtro;

      cartoesDeProjeto.forEach(function(cartao) {
        if (filtroEscolhido === 'todos') {
          cartao.style.display = '';
        } else {
          const etiquetas = cartao.querySelectorAll('.etiqueta');
          let encontrou = false;

          etiquetas.forEach(function(etiqueta) {
            const textoEtiqueta = etiqueta.textContent.toLowerCase().trim();
            if (textoEtiqueta.includes(filtroEscolhido)) {
              encontrou = true;
            }
          });

          cartao.style.display = encontrou ? '' : 'none';
        }
      });

    });
  });
}

function configurarContadores() {
  const elementos = document.querySelectorAll('.numero[data-meta]');

  if (elementos.length === 0) return;

  const observador = new IntersectionObserver(function(entradas) {
    entradas.forEach(function(entrada) {
      if (entrada.isIntersecting) {
        animarContador(entrada.target);
        observador.unobserve(entrada.target);
      }
    });
  });

  elementos.forEach(function(el) {
    observador.observe(el);
  });
}

function animarContador(elemento) {
  const valorFinal  = parseInt(elemento.dataset.meta, 10);
  const sufixo      = elemento.dataset.sufixo || '';
  const duracao     = 1200;
  const inicio      = performance.now();

  function atualizar(agora) {
    const tempoPassado = agora - inicio;
    const progresso    = Math.min(tempoPassado / duracao, 1);

    const valorAtual = Math.floor(progresso * valorFinal);
    elemento.textContent = valorAtual + sufixo;

    if (progresso < 1) {
      requestAnimationFrame(atualizar);
    } else {
      elemento.textContent = valorFinal + sufixo;
    }
  }

  requestAnimationFrame(atualizar);
}

document.addEventListener('DOMContentLoaded', function() {
  marcarPaginaAtiva();
  configurarMenuMobile();
  configurarFiltroProjetos();
  configurarContadores();
});
