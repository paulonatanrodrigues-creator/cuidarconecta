import { useParams, Link } from "react-router-dom";
import colaboradores from "../../base_dados_cuidadores.json";
import { gerarFotoPerfil } from "../utils/gerarFoto";

const formatarMoeda = (valor) =>
  valor !== undefined && valor !== null
    ? new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(valor)
    : "Não informado";

const formatarData = (data) => {
  if (!data) return "Não informado";
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
};

const simNao = (valor) => (valor ? "Sim" : "Não");

const slugify = (texto) =>
  (texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");

const formatarRegistroConselho = (registro) => {
  if (!registro) return "Não possui";
  if (typeof registro === "string") return registro;
  const { tipo, numero } = registro;
  if (tipo && numero) return `${tipo} ${numero}`;
  return tipo || numero || "Não possui";
};

function PerfilColaborador() {
  const { id } = useParams();
  const colaborador = colaboradores.find((c) => c.id === id);

  if (!colaborador) {
    return (
      <div className="perfil-container">
        <p>Colaborador não encontrado.</p>
        <Link to="/">Voltar para o início</Link>
      </div>
    );
  }

  const {
    nomeCompleto,
    genero,
    idade,
    telefone,
    email,
    cidade,
    estado,
    areaAtuacao,
    especialidades,
    anosExperiencia,
    escolaridade,
    certificados,
    registroConselho,
    disponibilidade,
    regiaoAtendimento,
    valores,
    documentacao,
    avaliacoes,
    idiomas,
    possuiVeiculoProprio,
    possuiCNH,
    fumante,
    aceitaPets,
    vacinasEmDia,
    statusPerfil,
    perfilVerificado,
    dataCadastro,
    contratosRealizados,
    taxaResposta,
  } = colaborador;

  const foto = gerarFotoPerfil(colaborador);

  return (
    <div className="perfil-container">
      <Link to="/" className="perfil-voltar">
        ← Voltar
      </Link>

      <div className="perfil-header">
        <img className="perfil-foto" src={foto} alt={nomeCompleto} />

        <div className="perfil-header-info">
          <h1>
            {nomeCompleto}{" "}
            {perfilVerificado && (
              <span className="perfil-badge-verificado">Verificado ✓</span>
            )}
          </h1>
          <h2>{areaAtuacao}</h2>
          <p>
            {cidade} - {estado}
          </p>
          <p>
            ⭐ {avaliacoes?.notaMedia ?? "-"} ({avaliacoes?.totalAvaliacoes ?? 0}{" "}
            avaliações)
          </p>
          <span className={`perfil-status status-${slugify(statusPerfil)}`}>
            {statusPerfil}
          </span>
        </div>
      </div>

      <div className="perfil-grid">
        <section className="perfil-secao">
          <h3>Dados Pessoais</h3>
          <ul>
            <li><strong>Gênero:</strong> {genero}</li>
            <li><strong>Idade:</strong> {idade} anos</li>
            <li><strong>Escolaridade:</strong> {escolaridade}</li>
            <li><strong>Idiomas:</strong> {idiomas?.join(", ") || "Não informado"}</li>
          </ul>
        </section>

        <section className="perfil-secao">
          <h3>Contato</h3>
          <ul>
            <li><strong>Telefone:</strong> {telefone}</li>
            <li><strong>E-mail:</strong> {email}</li>
          </ul>
        </section>

        <section className="perfil-secao">
          <h3>Atuação Profissional</h3>
          <ul>
            <li><strong>Área de atuação:</strong> {areaAtuacao}</li>
            <li><strong>Anos de experiência:</strong> {anosExperiencia}</li>
            <li><strong>Registro no conselho:</strong> {formatarRegistroConselho(registroConselho)}</li>
            <li><strong>Especialidades:</strong> {especialidades?.join(", ") || "Não informado"}</li>
          </ul>
        </section>

        <section className="perfil-secao">
          <h3>Certificados</h3>
          {certificados && certificados.length > 0 ? (
            <ul>
              {certificados.map((cert, index) => (
                <li key={index}>
                  <strong>{cert.nome}</strong> — {cert.instituicaoEmissora}
                  <br />
                  Emitido em {formatarData(cert.dataEmissao)} • Carga horária: {cert.cargaHoraria}
                </li>
              ))}
            </ul>
          ) : (
            <p>Nenhum certificado cadastrado.</p>
          )}
        </section>

        <section className="perfil-secao">
          <h3>Disponibilidade</h3>
          <ul>
            <li><strong>Turnos:</strong> {disponibilidade?.turnos?.join(", ") || "Não informado"}</li>
            <li><strong>Dias disponíveis:</strong> {disponibilidade?.diasDisponiveis?.join(", ") || "Não informado"}</li>
            <li><strong>Disponível aos finais de semana:</strong> {simNao(disponibilidade?.disponivelFinaisDeSemana)}</li>
            <li><strong>Início imediato:</strong> {simNao(disponibilidade?.inicioImediato)}</li>
          </ul>
        </section>

        <section className="perfil-secao">
          <h3>Região de Atendimento</h3>
          <ul>
            <li><strong>Cidades atendidas:</strong> {regiaoAtendimento?.cidadesAtendidas?.join(", ") || "Não informado"}</li>
            <li><strong>Raio de atendimento:</strong> {regiaoAtendimento?.raioAtendimentoKm} km</li>
          </ul>
        </section>

        <section className="perfil-secao">
          <h3>Valores</h3>
          <ul>
            <li><strong>Valor hora:</strong> {formatarMoeda(valores?.valorHora)}</li>
            <li><strong>Valor diária:</strong> {formatarMoeda(valores?.valorDiaria)}</li>
            <li><strong>Valor mensal:</strong> {formatarMoeda(valores?.valorMensal)}</li>
            <li><strong>Aceita negociação:</strong> {simNao(valores?.aceitaNegociacao)}</li>
          </ul>
        </section>

        <section className="perfil-secao">
          <h3>Documentação e Verificação</h3>
          <ul>
            <li><strong>Antecedentes criminais verificados:</strong> {simNao(documentacao?.antecedentesCriminaisVerificado)}</li>
            <li><strong>Documento de identidade verificado:</strong> {simNao(documentacao?.documentoIdentidadeVerificado)}</li>
            <li><strong>Verificação facial concluída:</strong> {simNao(documentacao?.verificacaoFacialConcluida)}</li>
          </ul>
        </section>

        <section className="perfil-secao">
          <h3>Outras Informações</h3>
          <ul>
            <li><strong>Possui veículo próprio:</strong> {simNao(possuiVeiculoProprio)}</li>
            <li><strong>Possui CNH:</strong> {simNao(possuiCNH)}</li>
            <li><strong>Fumante:</strong> {simNao(fumante)}</li>
            <li><strong>Aceita pets:</strong> {simNao(aceitaPets)}</li>
            <li><strong>Vacinas em dia:</strong> {simNao(vacinasEmDia)}</li>
          </ul>
        </section>

        <section className="perfil-secao">
          <h3>Estatísticas na Plataforma</h3>
          <ul>
            <li><strong>Contratos realizados:</strong> {contratosRealizados}</li>
            <li><strong>Taxa de resposta:</strong> {taxaResposta}</li>
            <li><strong>Data de cadastro:</strong> {formatarData(dataCadastro)}</li>
          </ul>
        </section>
      </div>
    </div>
  );
}

export default PerfilColaborador;
