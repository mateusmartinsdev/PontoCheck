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

camposHorarios.forEach(function (campo) {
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

function calcularSaida() {
    const entrada = converterParaMinutos(entradaSimples.value);
    const jornada = converterParaMinutos(jornadaSimples.value);

    if (entrada === null || jornada === null || jornada === 0) {
        resultado.hidden = false;
        conteudoResultado.innerHTML =
            '<p class="mensagem-erro">Por favor, Informe horários válidos e uma jornada maior que zero.</p>';
        return;
    }
    let intervalo = Number(intervaloSimples.value);

    if (intervaloSimples.value === 'personalizado') {
        intervalo = Number(intervaloPersonalizado.value);

        if (
            intervaloPersonalizado.value.trim() === '' ||
            !Number.isInteger(intervalo) ||
            intervalo < 0 ||
            intervalo > 1439
        ) {
            resultado.hidden = false;
            conteudoResultado.innerHTML =
                '<p class="mensagem-erro">Por favor, informe um intervalo válido.</p>';
            return;
        }
    }

    const tempoTotal = jornada + intervalo;

    if (tempoTotal >= 1440) {
        resultado.hidden = false;
        conteudoResultado.innerHTML =
            '<p class="mensagem-erro">A jornada com intervalo deve ser inferior a 24 horas.</p>';
        return;
    }
    const saida = entrada + tempoTotal;
    const diaSeguinte = saida >= 1440;
    resultado.hidden = false;
    conteudoResultado.innerHTML = `
        <div class="resultado-principal">
            <p>Horário previsto de saída</p>
            <strong class="horario-destaque">
            ${formatarHorario(saida)}
            </strong>
            <p> ${diaSeguinte ? 'Dia seguinte' : 'Mesmo dia'}</p>
        </div>
        <hr class="separador">

<div class="linha-resultado">
    <span>Jornada prevista</span>
    <strong>${formatarHorario(jornada)}</strong>
</div>

<div class="linha-resultado">
    <span>Intervalo</span>
    <strong>${formatarHorario(intervalo)}</strong>
</div>

<div class="linha-resultado">
    <span>Tempo total de permanência</span>
    <strong>${formatarHorario(tempoTotal)}</strong>
</div>
    `;
}
calcular.addEventListener('click', function () {
    if (modoAtual === 'simples') {
        calcularSaida();
    } else {
        calcularPersonalizado();
    }
});

function calcularPersonalizado() {
    const entrada = converterParaMinutos(entradaPersonalizada.value);
    const jornada = converterParaMinutos(jornadaPersonalizada.value);
    let inicio = converterParaMinutos(inicioIntervalo.value);
    let fim = converterParaMinutos(fimIntervalo.value);
    if (
        entrada === null ||
        jornada === null ||
        inicio === null ||
        fim === null ||
        jornada === 0
    ) {
        resultado.hidden = false;
        conteudoResultado.innerHTML =
            '<p class="mensagem-erro">Por favor, informe horários válidos e uma jornada maior que zero.</p>';
        return;
    }
    if (viradaDia.checked) {
        if (inicio < entrada) {
            inicio += 1440;
        }
        if (fim < inicio) {
            fim += 1440;
        }
    }

    if (inicio < entrada || fim < inicio) {
        resultado.hidden = false;
        conteudoResultado.innerHTML =
            '<p class="mensagem-erro">Verifique os horários informados.</p>';
        return;
    }

const intervalo = fim - inicio;
const tempoTotal = jornada + intervalo;

const saida = inicio - entrada >= jornada
    ? entrada + jornada
    : entrada + tempoTotal;

const permanenciaPrevista = saida - entrada;

if (permanenciaPrevista >= 1440 || fim - entrada >= 1440) {
    resultado.hidden = false;
    conteudoResultado.innerHTML =
        '<p class="mensagem-erro">A jornada com intervalo deve ser inferior a 24 horas.</p>';
    return;
}

const informouSaida = saidaReal.value.trim() !== ''; '';
    let saidaEfetiva = converterParaMinutos(saidaReal.value);
    if (informouSaida && saidaEfetiva === null) {
        resultado.hidden = false;
        conteudoResultado.innerHTML =
            '<p class="mensagem-erro">Informe um horário de saída válido.</p>';
        return;
    }
    if (informouSaida && viradaDia.checked) {
        if (saidaEfetiva < fim) {
            saidaEfetiva += 1440;
        }
    }
    if (informouSaida && (saidaEfetiva < fim || saidaEfetiva - entrada >= 1440)) {
        resultado.hidden = false;
        conteudoResultado.innerHTML =
            '<p class="mensagem-erro">Verifique o horário real de saída informado.</p>';
        return;
    }
    let horasTrabalhadas = null;
    let saldo = null;

    if (informouSaida) {
        horasTrabalhadas = saidaEfetiva - entrada - intervalo;
        saldo = horasTrabalhadas - jornada;
    }
    const diaSeguinte = saida >= 1440;

    resultado.hidden = false;
    conteudoResultado.innerHTML = `
        <div class="resultado-principal">
            <p>Horário previsto de saída</p>
            <strong class="horario-destaque">
            ${formatarHorario(saida)}
            </strong>
            <p> ${diaSeguinte ? 'Dia seguinte' : 'Mesmo dia'}</p>
        </div>
        
        <hr class="separador">

        <div class="linha-resultado">
            <span>Jornada prevista</span>
            <strong>${formatarHorario(jornada)}</strong>
        </div>

        <div class="linha-resultado">
            <span>Intervalo realizado</span>
            <strong>${formatarHorario(intervalo)}</strong>
        </div>

        <div class="linha-resultado">
            <span>Permanência prevista</span>
            <strong>${formatarHorario(permanenciaPrevista)}</strong>
        </div>
    `;
    if (informouSaida) {
        const percentual = (horasTrabalhadas / jornada) * 100;
        const progresso = Math.min(percentual, 100);
        const classeSaldo = saldo > 0
            ? "saldo-positivo"
            : saldo < 0
                ? "saldo-negativo"
                : "saldo-neutro";
        conteudoResultado.innerHTML += `
        <hr class="separador">

        <div class="linha-resultado">
            <span>Horas trabalhadas</span>
            <strong>${formatarHorario(horasTrabalhadas)}</strong>
        </div>

        <div class="linha-resultado">
        <span>Saldo da jornada</span>
    <strong class="${classeSaldo}">${formatarSaldo(saldo)}</strong>
    </div>

    <div class="linha-resultado">
    <span>Jornada cumprida</span>
    <strong>${percentual.toFixed(1)}%</strong>
</div>

<div class="barra-progresso">
    <div class="progresso-preenchimento ${percentual >= 100 ? 'completo' : ''}"
        style="width: ${progresso}%">
    </div>
</div>
        `;
    }
}

function formatarSaldo(saldo) {
    const sinal = saldo > 0 ? '+' : saldo < 0 ? '-' : '';
    return sinal + formatarHorario(Math.abs(saldo));
}
function limparCampos() {
    if (modoAtual === 'simples') {
        entradaSimples.value = '';
        jornadaSimples.value = '';
        intervaloSimples.value = '60';
        intervaloPersonalizado.value = '';
        campoIntervaloPersonalizado.hidden = true;
    }
    else {
        entradaPersonalizada.value = '';
        jornadaPersonalizada.value = '';
        inicioIntervalo.value = '';
        fimIntervalo.value = '';
        saidaReal.value = '';
        viradaDia.checked = false;
    }

    resultado.hidden = true;
    conteudoResultado.innerHTML = '';
}
limpar.addEventListener('click', limparCampos);
