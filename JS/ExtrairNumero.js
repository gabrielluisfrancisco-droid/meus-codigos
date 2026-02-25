const data = $input.first().json;

// tenta pegar os dois formatos
const remoteJid = data.body?.data?.key?.remoteJid || '';
const remoteJidAlt = data.body?.data?.key?.remoteJidAlt || '';

// função correta (nome consistente)
function extrairNumero(jid) {
  if (typeof jid !== 'string') return null;

  if (jid.endsWith('@s.whatsapp.net')) {
    return jid.replace('@s.whatsapp.net', '');
  }

  return null;
}

// tenta primeiro um, depois o outro
const numero =
  extrairNumero(remoteJid) ||
  extrairNumero(remoteJidAlt) ||
  null;

// retorno válido para o n8n
return [
  {
    json: {
      ...data,
      numero
    }
  }
];
