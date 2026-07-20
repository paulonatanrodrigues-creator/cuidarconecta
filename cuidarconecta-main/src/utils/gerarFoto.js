// Gera uma foto de pessoa real e aleatória (via randomuser.me),
// condizente com o gênero do colaborador. O índice é derivado do id
// para que o mesmo colaborador sempre receba a mesma foto.

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function gerarFotoPerfil(colaborador) {
  if (!colaborador) return "/fototeste.webp";

  const genero = colaborador.genero === "Masculino" ? "men" : "women";
  const chave = colaborador.id ?? colaborador.nomeCompleto ?? "colaborador";
  const indice = hashString(chave) % 100;

  return `https://randomuser.me/api/portraits/${genero}/${indice}.jpg`;
}

export default gerarFotoPerfil;
