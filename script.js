const modoSimples = document.getElementById('modoSimples');
const modoPersonalizado = document.getElementById('modoPersonalizado');

const painelSimples = document.getElementById('painelSimples');
const painelPersonalizado = document.getElementById('painelPersonalizado');

const entradaSimples = document.getElementById('entradaSimples');
const jornadaSimples = document.getElementById('jornadaSimples');
const intervaloSimples = document.getElementById('intervaloSimples');

const campoIntervaloPersonalizado = document.getElementById('campoIntervaloPersonalizado');
const intervaloPersonalizado = document.getElementById('intervaloPersonalizado');

const entradaPersonalizada = document.getElementById('entradaPersonalizada');
const jornadaPersonalizada = document.getElementById('jornadaPersonalizada');

const inicioIntervalo = document.getElementById('inicioIntervalo');
const fimIntervalo = document.getElementById('fimIntervalo');
const saidaReal = document.getElementById('saidaReal');
const viradaDia = document.getElementById('viradaDia');

const alternarTema = document.getElementById('alternarTema');
const calcular = document.getElementById('calcular');
const limpar = document.getElementById('limpar');
const resultado = document.getElementById('resultado');
const conteudoResultado = document.getElementById('conteudoResultado');

let modoAtual = 'simples';

function alternarModo(modo) {
    modoAtual = modo;

    painelSimples.hidden = modo !== 'simples';
    painelPersonalizado.hidden = modo !== 'personalizado';

    modoSimples.classList.toggle('ativo', modo === 'simples');
    modoPersonalizado.classList.toggle('ativo', modo === 'personalizado');

    modoSimples.setAttribute('aria-pressed', modo === 'simples');
    modoPersonalizado.setAttribute('aria-pressed', modo === 'personalizado');

    resultado.hidden = true;
}

modoSimples.addEventListener('click', function () {
    alternarModo('simples');
});

modoPersonalizado.addEventListener('click', function () {
    alternarModo('personalizado');
});

function aplicarTema(tema) {
    const temaClaro = tema === 'claro';

    document.body.classList.toggle('tema-claro', temaClaro);
    
    alternarTema.textContent = temaClaro ? '🌙' : '☀️';
    alternarTema.setAttribute(
    'aria-label',
     temaClaro ? 'Alternar para tema escuro' : 'Alternar para tema claro'
);

    localStorage.setItem('temaPontoCheck', temaClaro ? 'claro' : 'escuro');
}
    alternarTema.addEventListener('click', function () {
        const temaClaro = document.body.classList.contains('tema-claro');
        aplicarTema(temaClaro ? 'escuro' : 'claro');
    });

    const temaSalvo = localStorage.getItem('temaPontoCheck') || 'escuro';

    aplicarTema(temaSalvo);

    function converterParaMinutos(valor) {
        valor = valor.trim();
        if (/^\d{1,2}$/.test(valor)) {
    valor = valor + ':00';
}
        const formatoValido = /^(?:\d{1,2}:\d{2}|\d{3,4})$/;
        if (!formatoValido.test(valor)) {
            return null;
        }
        const numeros = valor.replace(':', '').padStart(4, '0');
        const horas = Number(numeros.slice(0, 2));
        const minutos = Number(numeros.slice(2, 4));

        if (horas > 23 || minutos > 59) {
            return null;
        }
        
        return horas * 60 + minutos;
    }

    function formatarHorario(totalMinutos) {
        const horas = Math.floor(totalMinutos / 60) % 24;
        const minutos = totalMinutos % 60;

        return String(horas).padStart(2, '0') + ':' +
         String(minutos).padStart(2, '0');
    }    
    
const camposHorarios = [
    entradaSimples,
    jornadaSimples,
    entradaPersonalizada,
    jornadaPersonalizada,
    inicioIntervalo,
    fimIntervalo,
    saidaReal
];

camposHorarios.forEach(campo => {
    campo.addEventListener('blur', function () {
        const minutos = converterParaMinutos(campo.value);
        if (minutos !== null) {
            campo.value = formatarHorario(minutos);
        }
    });
});

intervaloSimples.addEventListener('change', function () {
    campoIntervaloPersonalizado.hidden = 
    intervaloSimples.value !== 'personalizado';
});
