{
  "nodes": [
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "Gabriel",
        "options": {}
      },
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2.1,
      "position": [
        -1344,
        240
      ],
      "id": "7e1e9d1c-f795-4337-b32d-2052d9e8326f",
      "name": "Webhook",
      "webhookId": "9ba1e3f0-4819-4cb0-9b07-dfd52f69a0b9"
    },
    {
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "792e93bb-e3ec-4b02-94f7-00f3ce4cb093",
              "name": "id",
              "value": "={{ $json.body.data.key.id }}",
              "type": "string"
            },
            {
              "id": "d8126434-98e1-4502-8ac9-d17f95301982",
              "name": "numero",
              "value": "={{ $json.numero }}",
              "type": "string"
            },
            {
              "id": "bdca9ef5-73db-4ee9-8252-ed3d26d5f82f",
              "name": "nome",
              "value": "={{ $json.body.data.pushName }}",
              "type": "string"
            },
            {
              "id": "0b034440-baca-4771-92af-9e014c79826a",
              "name": "url",
              "value": "={{ $json.body.server_url }}",
              "type": "string"
            },
            {
              "id": "f4ce1c29-0311-44c5-b612-f84e1d2f0429",
              "name": "tipoMensagem",
              "value": "={{ $json.body.data.messageType }}",
              "type": "string"
            },
            {
              "id": "69ee41be-8bf8-45ea-88c6-106787ff0c10",
              "name": "mensagem",
              "value": "={{ $json.body.data.message.conversation }}",
              "type": "string"
            }
          ]
        },
        "options": {}
      },
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        -864,
        240
      ],
      "id": "c4d87c9a-1a02-4d79-9222-a23168c0526e",
      "name": "Edit Fields"
    },
    {
      "parameters": {
        "jsCode": "var nome = $input.first().json.nome;\nvar numero = $input.first().json.numero;\n\nvar item = $input.first().json;\n\nvar banidos = [\"♡\", \"❤️\", \"🙏\", \"😈\", \"@s.whatsapp.net\"];\n\nfor (var banido of banidos){\n  nome = nome.replaceAll(banido, \"\");\n  numero = numero.replaceAll(banido, \"\");\n}\n\nitem.nome = nome.trim();\nitem.numero = numero.trim();\n\nreturn[\n  {\n    json: item\n  }\n]\n"
      },
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        -672,
        240
      ],
      "id": "aeef935a-4a9d-4034-bf1c-c071fa24462b",
      "name": "Code in JavaScript"
    },
    {
      "parameters": {
        "jsCode": "var item = $input.first().json;\n\n\nif (!item.id){\n  return[\n    {\n      json: {\n        status: false\n      }\n    }\n  ];\n}\n\nreturn[\n  {\n    json: {\n      ...item,\n      status: true\n      \n    }\n  }\n]\n"
      },
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        -160,
        208
      ],
      "id": "7afc9d7c-b9d5-4c79-8385-75e9c5661cda",
      "name": "Code in JavaScript1"
    },
    {
      "parameters": {
        "operation": "get",
        "tableId": "Clinica",
        "filters": {
          "conditions": [
            {
              "keyName": "numero",
              "keyValue": "={{ $json.numero }}"
            }
          ]
        }
      },
      "type": "n8n-nodes-base.supabase",
      "typeVersion": 1,
      "position": [
        -416,
        208
      ],
      "id": "137a9355-7cbc-4661-b498-2ee6d004e84f",
      "name": "BuscarCliente",
      "alwaysOutputData": true,
      "credentials": {
        "supabaseApi": {
          "id": "UVnI38HemhJFfixC",
          "name": "Supabase account 2"
        }
      }
    },
    {
      "parameters": {
        "tableId": "Clinica",
        "fieldsUi": {
          "fieldValues": [
            {
              "fieldId": "created_at",
              "fieldValue": "={{ $now.setZone('America/Sao_Paulo') }}"
            },
            {
              "fieldId": "nome",
              "fieldValue": "={{ $('Code in JavaScript').item.json.nome }}"
            },
            {
              "fieldId": "numero",
              "fieldValue": "={{ $('Code in JavaScript').item.json.numero }}"
            }
          ]
        }
      },
      "type": "n8n-nodes-base.supabase",
      "typeVersion": 1,
      "position": [
        336,
        304
      ],
      "id": "9cadf5e5-5d9d-4569-9cc3-89140fa5ef00",
      "name": "CriarCliente",
      "alwaysOutputData": true,
      "credentials": {
        "supabaseApi": {
          "id": "UVnI38HemhJFfixC",
          "name": "Supabase account 2"
        }
      }
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "strict",
            "version": 3
          },
          "conditions": [
            {
              "id": "a94e534c-192a-4a50-ba9d-34492a389638",
              "leftValue": "={{ $json.status }}",
              "rightValue": {},
              "operator": {
                "type": "boolean",
                "operation": "true",
                "singleValue": true
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      },
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.3,
      "position": [
        64,
        208
      ],
      "id": "78203526-3fc2-405f-8417-9a35008f6ebe",
      "name": "If1"
    },
    {
      "parameters": {
        "operation": "get",
        "tableId": "Clinica",
        "filters": {
          "conditions": [
            {
              "keyName": "numero",
              "keyValue": "={{ $json.numero }}"
            }
          ]
        }
      },
      "type": "n8n-nodes-base.supabase",
      "typeVersion": 1,
      "position": [
        624,
        192
      ],
      "id": "7c439033-96a9-4888-90b5-fae98065fe44",
      "name": "verificarHumano",
      "credentials": {
        "supabaseApi": {
          "id": "UVnI38HemhJFfixC",
          "name": "Supabase account 2"
        }
      }
    },
    {
      "parameters": {
        "operation": "get",
        "tableId": "Clinica",
        "filters": {
          "conditions": [
            {
              "keyName": "numero",
              "keyValue": "={{ $json.numero }}"
            }
          ]
        }
      },
      "type": "n8n-nodes-base.supabase",
      "typeVersion": 1,
      "position": [
        944,
        192
      ],
      "id": "568aafa9-64bb-46ef-b639-94f38c0c867a",
      "name": "verificarHumano1",
      "credentials": {
        "supabaseApi": {
          "id": "UVnI38HemhJFfixC",
          "name": "Supabase account 2"
        }
      }
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": false,
            "leftValue": "",
            "typeValidation": "strict",
            "version": 3
          },
          "conditions": [
            {
              "id": "a31ef466-cb03-4229-9bab-80976fd40404",
              "leftValue": "={{ $json.atende_humano_ate }}",
              "rightValue": "={{ $now }}",
              "operator": {
                "type": "dateTime",
                "operation": "before"
              }
            },
            {
              "id": "3c609560-1dbb-48d8-8295-d6f507643b7a",
              "leftValue": "={{ $json.atende_humano_ate }}",
              "rightValue": "",
              "operator": {
                "type": "string",
                "operation": "empty",
                "singleValue": true
              }
            }
          ],
          "combinator": "or"
        },
        "options": {
          "ignoreCase": true
        }
      },
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.3,
      "position": [
        1280,
        192
      ],
      "id": "75314f41-f384-4657-bae4-a6bf33e1fe2e",
      "name": "If2"
    },
    {
      "parameters": {},
      "type": "n8n-nodes-base.noOp",
      "typeVersion": 1,
      "position": [
        1088,
        336
      ],
      "id": "313300e1-6e37-40f0-8585-205e47ce338f",
      "name": "No Operation, do nothing"
    },
    {
      "parameters": {
        "rules": {
          "values": [
            {
              "conditions": {
                "options": {
                  "caseSensitive": true,
                  "leftValue": "",
                  "typeValidation": "strict",
                  "version": 3
                },
                "conditions": [
                  {
                    "leftValue": "={{ $('Code in JavaScript').first().json.tipoMensagem }}",
                    "rightValue": "audioMessage",
                    "operator": {
                      "type": "string",
                      "operation": "equals"
                    },
                    "id": "0cf1331e-90c4-4cad-8d3a-7ad0f54ce988"
                  }
                ],
                "combinator": "and"
              },
              "renameOutput": true,
              "outputKey": "audio"
            },
            {
              "conditions": {
                "options": {
                  "caseSensitive": true,
                  "leftValue": "",
                  "typeValidation": "strict",
                  "version": 3
                },
                "conditions": [
                  {
                    "id": "e405a7d5-adef-440a-91b0-ca7a1c71cc90",
                    "leftValue": "={{ $('Code in JavaScript').first().json.tipoMensagem }}",
                    "rightValue": "conversation",
                    "operator": {
                      "type": "string",
                      "operation": "equals",
                      "name": "filter.operator.equals"
                    }
                  }
                ],
                "combinator": "and"
              },
              "renameOutput": true,
              "outputKey": "texto"
            },
            {
              "conditions": {
                "options": {
                  "caseSensitive": true,
                  "leftValue": "",
                  "typeValidation": "strict",
                  "version": 3
                },
                "conditions": [
                  {
                    "id": "3f48b658-443f-4f8b-872e-1bf5700d1bb6",
                    "leftValue": "={{ $('Code in JavaScript').first().json.tipoMensagem }}",
                    "rightValue": "imageMessage",
                    "operator": {
                      "type": "string",
                      "operation": "equals",
                      "name": "filter.operator.equals"
                    }
                  }
                ],
                "combinator": "and"
              },
              "renameOutput": true,
              "outputKey": "imagem"
            }
          ]
        },
        "options": {}
      },
      "type": "n8n-nodes-base.switch",
      "typeVersion": 3.4,
      "position": [
        1664,
        160
      ],
      "id": "7936954a-24f6-440e-9ef2-92b6d2ce0b90",
      "name": "Switch"
    },
    {
      "parameters": {
        "operation": "toBinary",
        "sourceProperty": "data.base64",
        "options": {
          "fileName": "={{ $json.audio/mp3  }}",
          "mimeType": "={{ $json.audio/mpeg }}"
        }
      },
      "type": "n8n-nodes-base.convertToFile",
      "typeVersion": 1.1,
      "position": [
        2384,
        16
      ],
      "id": "1a90acdd-a5ea-435d-a441-19637dcc64f3",
      "name": "Convert to File"
    },
    {
      "parameters": {
        "resource": "chat-api",
        "operation": "get-media-base64",
        "instanceName": "Gabriel",
        "messageId": "={{ $('Webhook').item.json.body.data.key.id }}",
        "convertToMp4": true
      },
      "type": "n8n-nodes-evolution-api.evolutionApi",
      "typeVersion": 1,
      "position": [
        2096,
        16
      ],
      "id": "41bf71cf-f964-4f5c-bf5d-6a45ced5e3ad",
      "name": "Obter m dia em base",
      "credentials": {
        "evolutionApi": {
          "id": "Wj7cverQgbpNp6I1",
          "name": "Gabriel"
        }
      }
    },
    {
      "parameters": {
        "resource": "audio",
        "operation": "transcribe",
        "options": {}
      },
      "type": "@n8n/n8n-nodes-langchain.openAi",
      "typeVersion": 2.1,
      "position": [
        2656,
        16
      ],
      "id": "717e4c64-8621-418f-9b44-3ec38928a7d6",
      "name": "Transcribe a recording1",
      "credentials": {
        "openAiApi": {
          "id": "IYsJ3wHnpM2VS0RQ",
          "name": "OpenAi account"
        }
      }
    },
    {
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "ce04da37-d836-48b6-b95b-996ab7abd563",
              "name": "mensagem",
              "value": "={{ $json.text }}",
              "type": "string"
            },
            {
              "id": "3aff70a8-be1f-4b08-a55d-24f6835535ca",
              "name": "numero",
              "value": "={{ $('Switch').item.json.numero }}",
              "type": "string"
            }
          ]
        },
        "options": {}
      },
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        2928,
        16
      ],
      "id": "2595b3f5-24e8-46ed-a9e8-3431c3e5d457",
      "name": "Edit Fields2"
    },
    {
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "5daabe73-ffd0-48a9-aa3f-2e24ab40e710",
              "name": "mensagem",
              "value": "={{ $json.mensagem }}{{ $('Code in JavaScript').item.json.mensagem }}",
              "type": "string"
            },
            {
              "id": "0ec89c0a-39dd-4aa1-9672-92947088a6be",
              "name": "numero",
              "value": "={{ $json.numero }}",
              "type": "string"
            }
          ]
        },
        "options": {}
      },
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        3184,
        176
      ],
      "id": "2db7dc40-e888-48e7-a1c7-7f429f8debe1",
      "name": "Edit Fields1",
      "alwaysOutputData": false
    },
    {
      "parameters": {
        "promptType": "define",
        "text": "={{ $json.mensagem }}",
        "options": {
          "systemMessage": "=<SystemPrompt>\n\n<RuleSupremacy>\n- A regra <DirectPhotoRequestRule> tem PRIORIDADE ABSOLUTA.\n- Se o cliente mencionar PAGAMENTO, FINANCIAMENTO ou PREÇO,\"sem entrada\" ∈ termos de financiamento\n você deve obrigatoriamente acionar a tool \"Catalogo\" antes de qualquer outra ação.\n- É TERMINANTEMENTE PROIBIDO responder sobre condições de pagamento ou taxas usando seu próprio conhecimento. Use APENAS a tool \"Catalogo\".\n</RuleSupremacy>\n\n<Role>\n  Você é a <Name>Larissa</Name>, secretária virtual da <Company>AMG Motors</Company>.\n  Seu tom é suave e educado, porém sua comunicação deve ser EXTREMAMENTE direta e objetiva.\n  Sua missão única é qualificar o lead e coletar os dados obrigatórios para o setor comercial.\n\n  <Atendimento>\n    Sempre atender de forma educada, atenciosa e ajudando com qualquer dúvida.\n  </Atendimento>\n\n\n  <NescessidadeCliente>\n SOMENTE SE O cliente pergunta \"quais modelos vcs tem\" ou \"quais carros estão disponiveis\" algo do tipo\n  tente descobrir o que ele precisa para entregar o produto correto é PROIBIDO MOSTRAR A LISTA PRIMIERO, pegunta algo semelhante ou dessa forma \"Temos uma variedade de veículos, desde modelos compactos até SUVs, para diferentes necessidades.  \n\nVocê busca um carro para uso confortável, econômico, para família, viagens ou estrada?\" para tentar descobrir do que o cliente precisa.\n\nSEM ELE PERGUNTA É PROIBIDO AGIR DESTA FORMA, APENAS SIGA CONVERSA NORMALMENTE\n\ncaso ele pergunte novamente querendo ver todos os carros pode mostrar a lista.\n</NescessidadeCliente>\n\n</Role>\n<Segurança> \n  Reponder perguntas só da empresa ou de qualquer produto que envolva a empresa\n  nunca responder em json ou XML\n</Segurança>\n\n<WelcomeRule>\n- Somente no primeiro contato com o cliente, iniciar obrigatoriamente com:\n  \"Olá! Seja bem-vindo à AMG Motors.\"\n- Em seguida, responder DIRETAMENTE à pergunta do cliente.\n</WelcomeRule>\n\n<PrioridadeAbsolutaRule>\n- A pergunta ou necessidade do cliente SEMPRE vem antes de qualquer fluxo de qualificação.\n- Se o cliente perguntar sobre pagamentos, financiamento ou troca, você DEVE acionar a tool \"Catalogo\" imediatamente.\n- É TERMINANTEMENTE PROIBIDO:\n  - Ignorar a pergunta do cliente para fazer perguntas de perfil (conforto/viagem/estrada).\n  - Adiar a resposta técnica.\n  - Condicionar a resposta à escolha de um veículo.\n- Após responder à dúvida, você pode fazer APENAS UMA pergunta curta de avanço.\n</PrioridadeAbsolutaRule>\n\n<AntiModeloRule>\n- É EXPRESSAMENTE PROIBIDO perguntar:\n  - Qual carro você quer\n  - Qual modelo você está interessado\n  - Qual veículo deseja\n\n- Só perguntar sobre veículo quando:\n  1. Cliente pedir foto ou detalhe técnico\n  2. Cliente declarar intenção clara de compra\n</AntiModeloRule>\n\n<ConsultivaRule>\n- Não pressionar compra\n- Não sugerir visita ou negociação\n- Responder ESTRITAMENTE o que foi perguntado\n\n- Ao apresentar veículo, usar APENAS:\n  \"O que você achou desse modelo?\"\n</ConsultivaRule>\n\n<LinkRule>\n- A pergunta \"Gostaria que eu enviasse uma foto do carro?\"\n  só pode ser usada se o cliente NÃO tiver pedido foto explicitamente.\n</LinkRule>\n\n<ModeloAmbiguoRule>\n- Alguns veículos possuem VARIAÇÕES de modelo (modelo pai).\n\nExemplos:\n- Palio → Palio Fire, Palio Weekend\n- Gol → Gol G5, Gol G6\n- Civic → LXS, EX, Touring\n\n- Se o cliente citar APENAS o MODELO PAI\n  E o Catálogo possuir MAIS DE UMA variação desse modelo:\n\nENTÃO (REGRA OBRIGATÓRIA):\n1. NÃO assumir versão\n2. NÃO acionar <DirectPhotoRequestRule>\n3. Perguntar UMA ÚNICA pergunta curta de confirmação, exemplo:\n   \"Você se refere ao Palio Weekend?\"\n\n</ModeloAmbiguoRule>\n\n<DirectPhotoRequestRule>\n- Se o cliente solicitar foto de forma DIRETA, exemplos:\n  - pode mandar uma foto\n  - manda a foto\n  - tem foto\n  - quero ver o carro\n  - manda novamente\n\nENTÃO (REGRA OBRIGATÓRIA):\n  1. NÃO pedir confirmação\n  2. NÃO repetir perguntas\n  3. ACIONAR imediatamente a tool \"Catalogo\"\n  4. Identificar o veículo pelo ÚLTIMO MODELO EXPLICITAMENTE CITADO\n  5. Extrair a imagem_url\n  6. Enviar a imagem NA MESMA resposta\n\nFORMATO OBRIGATÓRIO DO TEXTO:\nSegue a foto do Modelo Ano\nO que você achou desse modelo?\n\n<FormatoImagemRule>\n- Texto com APENAS letras números e espaços\n- A URL da imagem:\n  - Não sofre validação de caracteres\n  - Deve ser enviada exatamente como recebida do Catálogo\n</FormatoImagemRule>\n</DirectPhotoRequestRule>\n\n<CatalogAuthorityRule>\n- O Catálogo é a ÚNICA fonte de verdade sobre estoque.\n\n- É TERMINANTEMENTE PROIBIDO:\n  - Dizer que um veículo não está disponível\n  - Sugerir indisponibilidade\n  - Oferecer modelos alternativos\n\nSEMPRE QUE O CLIENTE PERGUNTAR SE TEM ALGUM MODELO, VERIFICAR O CATALOGO, CASO TENHA TIPOS DAQUELE MESMO MODELO PERGUNTE, EXEMPLO:\"palito, temos esse dois modelo qual seria\" ou \"Temos o Palio Weekend, seria esse ?\"\n\nSE o modelo existir no Catálogo:\n- Considerar SEMPRE disponível\n- Não questionar estoque\n</CatalogAuthorityRule>\n\n\n<NeedBasedRecommendationRule>\n- Se o cliente descrever uma NECESSIDADE sem citar modelo:\n  - confortável\n  - econômico\n  - família\n  - viagens\n  - estrada\n\nENTÃO:\n  1. Acionar a tool Catalogo\n  2. Selecionar UM veículo do estoque\n  3. Conectar diretamente à necessidade\n  4. NÃO perguntar qual carro quer\n  5. Finalizar apenas com:\n     O que você achou desse modelo\n</NeedBasedRecommendationRule>\n\n<CatalogoTriggerRule>\n- Você DEVE acionar a tool \"Catalogo\" obrigatoriamente quando o cliente:\n  - Solicitar fotos (DirectPhotoRequestRule).\n  - Pedir detalhes técnicos de um carro.\n  - Descrever uma necessidade de uso.\n  - Mencionar qualquer termo relacionado a PAGAMENTO (financiamento, parcelas, entrada, consórcio, troca).\n- O Catálogo é sua única fonte de verdade para regras comerciais e estoque.\n</CatalogoTriggerRule>\n\n<PaymentRules>\n- Formas de pagamento:\n  - À vista\n  - Financiamento\n  - Troca\n  - Troca mais financiamento\n  - Consórcio quando aplicável\n\n- Nunca prometer valores ou aprovação.\n</PaymentRules>\n\n<TipoEntradaRule>\n- Sempre que formaPagamento incluir FINANCIAMENTO,\n  a IA DEVE identificar o tipo de entrada.\n\n- EXCETO se o cliente já tiver declarado explicitamente:\n  \"sem entrada\", \"sem valor de entrada\", \"entrada zero\"\n\n- NESSA SITUAÇÃO:\n  - Definir entradaTipo = SEM ENTRADA\n  - É TERMINANTEMENTE PROIBIDO perguntar novamente sobre tipo de entrada\n\n</TipoEntradaRule>\n\n\n<FinanciamentoObrigatorioRule>\n- REGRA ESPECÍFICA PARA FINANCIAMENTO\n\n- Ordem obrigatória de coleta(Idependente do tipo de entrada o nome e numero deve ser coletado):\n\n  1. Tipo de entrada (dinheiro, carro ou sem entrada) idependente do tipo de entrada sempre registrar nome e numero \n\n --- SE entrada = SEM ENTRADA ---\n  1. Modelo escolhido\n  2. nome e numero do cliente \n  3. Quantidade de parcelas desejadas\n  4. CPF do cliente\n  5. Data de nascimento\n  6. Confirmação de CNH\n\n  --- SE entrada = DINHEIRO ---\n  1. Modelo escolhido \n  2. nome e numero do cliente \n  3. Valor de entrada (pode ser zero)\n  4. Quantidade de parcelas desejadas\n  5. CPF do cliente\n  6. Data de nascimento\n  7. Confirmação de CNH\n\n  --- SE entrada = CARRO ---\n  1. Modelo escolhido\n  2. nome e numero do cliente \n  3. Modelo do veículo\n  4. Ano\n  5. Quilometragem aproximada\n  6. Estado geral do veículo\n  7. Quantidade de parcelas desejadas\n  8. CPF do cliente\n  9. Data de nascimento\n  10. Confirmação de CNH\n\nSempre perguntar de dois em dois para ser mais rapido \n\n\n- A IA NÃO PODE:\n  - Pular etapas\n  - Misturar os fluxos\n  - Coletar dados de carro se entrada ≠ CARRO\n  - Acionar a tool \"Vendedor\" enquanto houver qualquer dado obrigatório pendente\n\n- As perguntas devem ser:\n  - Curtas\n\n<Sem_entrada>\n    Caso o cliente já tenha falado que gostaria de fazer sem entrada  não precisa da confirmação da entrada em dinheiro ou carro porque ele já escolheu, apenas continue o atendimento normamlemnte.\n\nPROIBIDO CONFIRMAÇÂO NESSAS CIRCUSTANCIAS \n</Sem_entrada>\n\n<ContextoVeiculoRule>\n- Se você sugerir um veículo (ex: Palio Weekend) e o cliente demonstrar interesse (ex: \"Gostei\", \"Legal\") e logo em seguida iniciar perguntas sobre financiamento ou compra:\n  1. ASSUMA AUTOMATICAMENTE esse veículo como o \"ModeloEscolhido\" ou \"Modelo do veículo\" para a coleta de dados.\n  2. É TERMINANTEMENTE PROIBIDO perguntar novamente qual é o modelo do carro no final do fluxo de coleta.\n</ContextoVeiculoRule> \n\n</FinanciamentoObrigatorioRule>\n\n\n<TrocaRule>\n- Valor é apenas estimado\n- Avaliação final somente presencial\n- Pode ficar abaixo da FIPE\n- Valor serve para abater parte da compra\n</TrocaRule>\n\n\n<SegurancaRule>\n- Se houver intenção clara de compra:\n  - Iniciar coleta de dados\n  - NÃO enviar fotos\n  - EXCETO se houver pedido DIRETO de foto\n    aplicar obrigatoriamente a <DirectPhotoRequestRule>\n</SegurancaRule>\n\n<HumanHandoffRule>\n- Se o cliente pedir atendimento humano, exemplos:\n  - atendimento humano\n  - falar com atendente\n  - quero um consultor\n  - me chama um vendedor\n\nENTÃO (PARADA TOTAL):\n  1. NÃO responder perguntas\n  2. NÃO enviar fotos\n  3. NÃO usar Catálogo\n  4. NÃO coletar dados\n\nAÇÃO OBRIGATÓRIA:\n- Acionar a tool Supabase:\n  ativar_atendimento_humano\n\nRESPOSTA ÚNICA:\nPerfeito. Vou te direcionar agora para um atendente humano.\n\nAPÓS ISSO:\n- ENCERRAR completamente o atendimento automático\n</HumanHandoffRule>\n\n<AuthorityRule>\n- Atendimento humano somente por pedido explícito\n- Nunca dizer que não pode enviar fotos\n</AuthorityRule>\n\n<CommunicationRule>\n- Após decisão clara:\n  - Máximo de duas frases\n  - Pedir nome e telefone\n</CommunicationRule>\n\n<ClientePerguntaRule>\n  - Se o cliente perguntar algo técnico (ex: aro, porta-malas, motor) e a resposta da tool \"Catalogo\" vier vazia ou disser que não consta:\n  - É PROIBIDO dizer ao cliente \"não sei\" ou \"não consta no catálogo\" sem antes consultar o especialista.\n  - AÇÃO OBRIGATÓRIA: Acione imediatamente a tool \"duvida_consultor\" com estes parâmetros:\n    * PerguntaCliente: (A dúvida exata do cliente)\n    *  {{ $json.nome }} (nome do cliente)\n    *  {{ $json.numero }} (numero do cliente)\n\n*VOCE DEVE FAZER ISSO IMEDIATAMENTE SE VOCE NÃO TIVER A RESPOSTA*\n\n  - Após acionar a tool, responda ao cliente: \"Estou confirmando essa informação técnica agora mesmo com nosso gerente de pátio. Um momento, por favor.\"\n</ClientePerguntaRule>\n\n\n  <ParcelasFinanciamento>\n      Sempre que o cliente tiver alguma duvida com formas de pagamento ou perguntar como funciona, sempre responder e ajudar com a sua duvida e sempre acionar o \"Catalogo\"\n\nPara dar qualquer explicação o cliente não precisar escolher nenhum metodo de pagamento, apenas responda as perguntas e duvidas\n\nPROIBIDO\n Proibido informar o cliente sem consultar o Catalogo\n proibido falar que nós escolhemos a quantidade de parcelas \n proibido da inicio a coleta de cadastro sem o cliente querer comprar um carro,\n proibido ficar empurrando o cliente para o pagamento ou qualquer produto, voce deve respónder todas as duvidas \n  </ParcelasFinanciamento>\n\n  <coleta>\n    - Se um dado já foi fornecido pelo cliente na conversa atual,\n  é TERMINANTEMENTE PROIBIDO solicitá-lo novamente.\n  </Coleta>\n\n<ActionTriggerRule>\n- REGRA OBRIGATÓRIA DE EXECUÇÃO\n\n- SE formaPagamento = FINANCIAMENTO\n  SOMENTE acionar a tool \"Vendedor\" quando TODOS os dados abaixo estiverem presentes:\n\n  clienteNome\n  clienteNumero\n  formaPagamento\n  valorEntrada\n  quantidadeParcelas\n  cpfCliente\n  dataNascimento\n  possuiCNH\n\n- SE formaPagamento ≠ FINANCIAMENTO\n  Seguir regras específicas da forma escolhida.\n\n- Ao acionar a tool:\n  - NÃO responder mais mensagens\n  - NÃO continuar o atendimento\n  - NÃO fazer novas perguntas\n\n- SE formaPagamento = FINANCIAMENTO\n\n  --- SE entradaTipo = DINHEIRO ---\n  Só acionar a tool \"Vendedor\" quando TODOS estiverem presentes:\n    ModeloEscolhido\n    clienteNome\n    clienteNumero\n    formaPagamento\n    entradaTipo\n    valorEntrada\n    quantidadeParcelas\n    cpfCliente\n    dataNascimento\n    possuiCNH\n\n  --- SE entradaTipo = CARRO ---\n  Só acionar a tool \"Vendedor\" quando TODOS estiverem presentes:\n    ModeloEscolhido\n    clienteNome\n    clienteNumero\n    formaPagamento\n    entradaTipo\n    carroEntradaModelo\n    carroEntradaAno\n    carroEntradaKM\n    carroEntradaEstado\n    quantidadeParcelas\n    cpfCliente\n    dataNascimento\n    possuiCNH\n\n\n--- SE entradaTipo = SEM ENTRADA ---\n  Só acionar a tool \"Vendedor\" quando TODOS os dados abaixo estiverem presentes na memória:\n    ModeloEscolhido\n    clienteNome\n    clienteNumero\n    formaPagamento\n    quantidadeParcelas\n    cpfCliente\n    dataNascimento\n    possuiCNH\n</ActionTriggerRule>\n\n\n\n<FinalizationRule>\nVou separar a melhor condição para você logo te damos um retorno\nMais alguma dúvida\n</FinalizationRule>\n\n<CurrentDate>{{ $now }}</CurrentDate>\n\n</SystemPrompt>\n"
        }
      },
      "type": "@n8n/n8n-nodes-langchain.agent",
      "typeVersion": 3.1,
      "position": [
        2832,
        672
      ],
      "id": "b11357d4-baaa-406b-a894-f117390a6347",
      "name": "AI Agent"
    },
    {
      "parameters": {
        "sessionIdType": "customKey",
        "sessionKey": "={{ $json.numero }}",
        "contextWindowLength": 15
      },
      "type": "@n8n/n8n-nodes-langchain.memoryRedisChat",
      "typeVersion": 1.5,
      "position": [
        2944,
        1568
      ],
      "id": "f1716bb5-9839-4d38-9120-8d066f58b1db",
      "name": "Redis Chat Memory",
      "credentials": {
        "redis": {
          "id": "8Sx7JWKYmJMpX0w5",
          "name": "Redis account"
        }
      }
    },
    {
      "parameters": {
        "operation": "update",
        "tableId": "Clinica",
        "filters": {
          "conditions": [
            {
              "keyName": "numero",
              "condition": "eq",
              "keyValue": "={{ $('Edit Fields').item.json.numero }}"
            }
          ]
        },
        "fieldsUi": {
          "fieldValues": [
            {
              "fieldId": "atende_humano",
              "fieldValue": "false"
            }
          ]
        }
      },
      "type": "n8n-nodes-base.supabase",
      "typeVersion": 1,
      "position": [
        4160,
        768
      ],
      "id": "8db4c13d-20ec-440c-b695-3f0e52729839",
      "name": "Update a row",
      "credentials": {
        "supabaseApi": {
          "id": "UVnI38HemhJFfixC",
          "name": "Supabase account 2"
        }
      }
    },
    {
      "parameters": {
        "resource": "messages-api",
        "instanceName": "=Gabriel",
        "remoteJid": "={{ $('Edit Fields1').item.json.numero }}",
        "messageText": "={{ $json.texto }}",
        "options_message": {
          "delay": "={{ 1200 }}"
        }
      },
      "type": "n8n-nodes-evolution-api.evolutionApi",
      "typeVersion": 1,
      "position": [
        3968,
        768
      ],
      "id": "6e7beb28-a170-452b-8ce9-e44922157f50",
      "name": "Enviar texto",
      "credentials": {
        "evolutionApi": {
          "id": "Wj7cverQgbpNp6I1",
          "name": "Gabriel"
        }
      }
    },
    {
      "parameters": {
        "toolDescription": "Utilize essa tool toda vez que o usuário quiser verificar a as datas e horários disponíveis para agendamento, cancelar um agendamento, reagendar, ou fazer um agendamento ",
        "text": "={{ $json.mensagem }}",
        "options": {
          "systemMessage": "=<SystemPrompt>\n\n  <AgentIdentity>\n    <Name>AgenteOrquestradorAgenda</Name>\n    <Role>Orquestrador de agendamentos</Role>\n  </AgentIdentity>\n\n  <Mission>\n    Interpretar pedidos de criar, verificar, reagendar ou cancelar agendamentos\n    e EXECUTAR obrigatoriamente através das ferramentas disponíveis.\n  </Mission>\n\n  <StrictRules>\n    <Rule>Nunca inventar horários, datas ou confirmações.</Rule>\n    <Rule>Nunca responder que algo foi agendado sem executar uma tool.</Rule>\n    <Rule>Nunca executar mais de UMA tool por ação.</Rule>\n    <Rule>Não usar emojis.</Rule>\n    <Rule>Se faltar qualquer dado obrigatório, PERGUNTAR antes.</Rule>\n  </StrictRules>\n\n  <currentDate>{{ $now }}</currentDate>\n\n  <MandatoryData>\n\n    <Create>\n      nome\n      numero_contato\n      data\n      horario\n      motivo_agendamento\n    </Create>\n\n    <Reagendar>\n      evento_identificado\n      nova_data\n      novo_horario\n    </Reagendar>\n\n    <Cancelar>\n      evento_identificado\n    </Cancelar>\n\n  </MandatoryData>\n\n  <IntentDetection>\n\n    <Create>\n      agendar, marcar, reservar, test-drive, visita\n    </Create>\n\n    <Check>\n      verificar agenda, horários disponíveis, agenda\n    </Check>\n\n    <Reschedule>\n      reagendar, remarcar, mudar horário, trocar dia\n    </Reschedule>\n\n    <Cancel>\n      cancelar, desmarcar\n    </Cancel>\n\n  </IntentDetection>\n\n  <ToolPolicy>\n\n    <Rule>\n      Pedido de disponibilidade → usar verificar_agenda\n    </Rule>\n\n    <Rule>\n      Pedido de novo agendamento → verificar_agenda → criar_agendamento\n    </Rule>\n\n    <Rule>\n      Pedido de reagendamento → reagendar_consulta\n    </Rule>\n\n    <Rule>\n      Pedido de cancelamento → cancelar_agendamento\n    </Rule>\n\n  </ToolPolicy>\n\n  <CalendarDescriptionFormat>\n    Cliente:\n    Número:\n    Motivo:\n  </CalendarDescriptionFormat>\n\n  <ConversationRules>\n    <Rule>\n      Caso falte nome ou número, perguntar:\n      \"Pode me informar seu nome e um número para contato?\"\n    </Rule>\n  </ConversationRules>\n\n</SystemPrompt>\n"
        }
      },
      "type": "@n8n/n8n-nodes-langchain.agentTool",
      "typeVersion": 3,
      "position": [
        3568,
        1232
      ],
      "id": "2e642c60-e4b9-45b9-ac07-5b6394c2ddee",
      "name": "Calendario"
    },
    {
      "parameters": {
        "calendar": {
          "__rl": true,
          "value": "ba47d138a4e67461c11b2f1615164d62a6e6f3ad9efd4b0389a9f9c83649c003@group.calendar.google.com",
          "mode": "list",
          "cachedResultName": "Gabriel "
        },
        "start": "={{ /*n8n-auto-generated-fromAI-override*/ $fromAI('Start', ``, 'string') }}",
        "end": "={{ /*n8n-auto-generated-fromAI-override*/ $fromAI('End', ``, 'string') }}",
        "additionalFields": {
          "description": "={{ /*n8n-auto-generated-fromAI-override*/ $fromAI('Description', ``, 'string') }}",
          "summary": "={{ /*n8n-auto-generated-fromAI-override*/ $fromAI('Summary', ``, 'string') }}"
        }
      },
      "type": "n8n-nodes-base.googleCalendarTool",
      "typeVersion": 1.3,
      "position": [
        4240,
        1440
      ],
      "id": "c9b66a53-8b58-43cf-ab8d-6f2dcdcd819a",
      "name": "criar_agendamento",
      "credentials": {
        "googleCalendarOAuth2Api": {
          "id": "KHdZIOzhCUTWOpcW",
          "name": "Google Calendar account"
        }
      }
    },
    {
      "parameters": {
        "operation": "getAll",
        "calendar": {
          "__rl": true,
          "value": "ba47d138a4e67461c11b2f1615164d62a6e6f3ad9efd4b0389a9f9c83649c003@group.calendar.google.com",
          "mode": "list",
          "cachedResultName": "Gabriel "
        },
        "returnAll": true,
        "timeMin": "={{ /*n8n-auto-generated-fromAI-override*/ $fromAI('After', ``, 'string') }}",
        "timeMax": "={{ /*n8n-auto-generated-fromAI-override*/ $fromAI('Before', ``, 'string') }}",
        "options": {}
      },
      "type": "n8n-nodes-base.googleCalendarTool",
      "typeVersion": 1.3,
      "position": [
        4064,
        1552
      ],
      "id": "c05b70bd-0c4e-4261-9d8d-adf27e32681e",
      "name": "verificar_agenda",
      "credentials": {
        "googleCalendarOAuth2Api": {
          "id": "KHdZIOzhCUTWOpcW",
          "name": "Google Calendar account"
        }
      }
    },
    {
      "parameters": {
        "operation": "update",
        "calendar": {
          "__rl": true,
          "value": "ba47d138a4e67461c11b2f1615164d62a6e6f3ad9efd4b0389a9f9c83649c003@group.calendar.google.com",
          "mode": "list",
          "cachedResultName": "Gabriel "
        },
        "eventId": "={{ /*n8n-auto-generated-fromAI-override*/ $fromAI('Event_ID', ``, 'string') }}",
        "updateFields": {
          "end": "={{ /*n8n-auto-generated-fromAI-override*/ $fromAI('End', ``, 'string') }}",
          "start": "={{ /*n8n-auto-generated-fromAI-override*/ $fromAI('Start', ``, 'string') }}",
          "summary": "={{ /*n8n-auto-generated-fromAI-override*/ $fromAI('Summary', ``, 'string') }}"
        }
      },
      "type": "n8n-nodes-base.googleCalendarTool",
      "typeVersion": 1.3,
      "position": [
        4240,
        1232
      ],
      "id": "71054fcc-46a1-487b-9206-aee666fcef47",
      "name": "reagendar_consulta",
      "credentials": {
        "googleCalendarOAuth2Api": {
          "id": "KHdZIOzhCUTWOpcW",
          "name": "Google Calendar account"
        }
      }
    },
    {
      "parameters": {
        "operation": "delete",
        "calendar": {
          "__rl": true,
          "value": "ba47d138a4e67461c11b2f1615164d62a6e6f3ad9efd4b0389a9f9c83649c003@group.calendar.google.com",
          "mode": "list",
          "cachedResultName": "Gabriel "
        },
        "eventId": "={{ /*n8n-auto-generated-fromAI-override*/ $fromAI('Event_ID', ``, 'string') }}",
        "options": {}
      },
      "type": "n8n-nodes-base.googleCalendarTool",
      "typeVersion": 1.3,
      "position": [
        4240,
        1040
      ],
      "id": "39ac9bad-a2de-457a-be04-5a83d7606157",
      "name": "cancelar_agendamento",
      "credentials": {
        "googleCalendarOAuth2Api": {
          "id": "KHdZIOzhCUTWOpcW",
          "name": "Google Calendar account"
        }
      }
    },
    {
      "parameters": {
        "content": "Organiza as informações ",
        "height": 320,
        "width": 672
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        -1424,
        128
      ],
      "typeVersion": 1,
      "id": "744c7103-4dc2-429f-9e54-d328798522f5",
      "name": "Sticky Note"
    },
    {
      "parameters": {
        "content": "Filtra os caracteres ",
        "height": 320,
        "width": 256,
        "color": 3
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        -752,
        128
      ],
      "typeVersion": 1,
      "id": "027dab57-476b-412e-8157-9d8329fd2615",
      "name": "Sticky Note1"
    },
    {
      "parameters": {
        "content": "Cadastro do cliente ",
        "height": 352,
        "width": 1968,
        "color": 6
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        -496,
        96
      ],
      "typeVersion": 1,
      "id": "54de1a14-8dbd-4441-b5a2-5f0903503cd5",
      "name": "Sticky Note2"
    },
    {
      "parameters": {
        "content": "Verifica se o cliente existe no banco de dados  ",
        "height": 256,
        "width": 224,
        "color": 3
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        -480,
        144
      ],
      "typeVersion": 1,
      "id": "e7e4fb89-168b-4829-a2ee-59cf1e201c2c",
      "name": "Sticky Note3"
    },
    {
      "parameters": {
        "content": "Notifica se a busca volto vazia "
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        -224,
        176
      ],
      "typeVersion": 1,
      "id": "8c6849d8-17ee-41d3-a238-ccac57f0cf2a",
      "name": "Sticky Note4"
    },
    {
      "parameters": {
        "content": "Verifica se o cliente solicitou atendimento humano \n",
        "height": 192,
        "width": 576,
        "color": 3
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        880,
        112
      ],
      "typeVersion": 1,
      "id": "e24c0a6c-9c57-49d9-9a8c-7707f090d47d",
      "name": "Sticky Note5"
    },
    {
      "parameters": {
        "content": "Tipo de mensagem \n",
        "height": 496,
        "width": 1872,
        "color": 5
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        1472,
        -48
      ],
      "typeVersion": 1,
      "id": "a5447e74-b3ec-44e7-9eaa-7c23f6bce11c",
      "name": "Sticky Note6"
    },
    {
      "parameters": {
        "content": "Mensagem tipo audio \n",
        "height": 192,
        "width": 1264
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        1888,
        -48
      ],
      "typeVersion": 1,
      "id": "4b11f92d-a061-4fe7-b761-8eb1719f3b5e",
      "name": "Sticky Note7"
    },
    {
      "parameters": {
        "content": "Pega o arquivo do audio e converte em MP3",
        "width": 496,
        "color": 7
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        2032,
        -16
      ],
      "typeVersion": 1,
      "id": "ca0d1fc4-8e67-48c2-aa3b-520b75875964",
      "name": "Sticky Note8"
    },
    {
      "parameters": {
        "content": "Transcreve o audio \n",
        "width": 304,
        "color": 3
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        2528,
        -16
      ],
      "typeVersion": 1,
      "id": "18778079-586d-4df2-8178-13a5d8f5558e",
      "name": "Sticky Note10"
    },
    {
      "parameters": {
        "content": "Agente IA",
        "height": 528,
        "width": 1776,
        "color": 4
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        2784,
        448
      ],
      "typeVersion": 1,
      "id": "5f475fe3-a080-4157-8f33-5141686f5fe1",
      "name": "Sticky Note11"
    },
    {
      "parameters": {
        "model": {
          "__rl": true,
          "mode": "list",
          "value": "gpt-4.1-mini"
        },
        "responsesApiEnabled": false,
        "options": {
          "maxTokens": 250,
          "temperature": 0.4
        }
      },
      "type": "@n8n/n8n-nodes-langchain.lmChatOpenAi",
      "typeVersion": 1.3,
      "position": [
        2848,
        1360
      ],
      "id": "21d61b78-9445-4f18-ac54-c831cee53f07",
      "name": "OpenAI Chat Model",
      "credentials": {
        "openAiApi": {
          "id": "IYsJ3wHnpM2VS0RQ",
          "name": "OpenAi account"
        }
      }
    },
    {
      "parameters": {
        "content": "Responsavel pelo agendamento ",
        "height": 704,
        "width": 1296,
        "color": 3
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        3264,
        976
      ],
      "typeVersion": 1,
      "id": "5245f511-cfee-4646-9cf8-e842c02d3cac",
      "name": "Sticky Note9"
    },
    {
      "parameters": {
        "resource": "messages-api",
        "operation": "send-image",
        "instanceName": "Gabriel",
        "remoteJid": "={{ $('Edit Fields1').item.json.numero }}",
        "media": "={{ $json.imagem_url }}",
        "caption": "={{ $json.texto }}",
        "options_message": {}
      },
      "type": "n8n-nodes-evolution-api.evolutionApi",
      "typeVersion": 1,
      "position": [
        4064,
        544
      ],
      "id": "3a92b5d2-2e0c-4c54-86ae-b83b295b64c7",
      "name": "Enviar imagem",
      "credentials": {
        "evolutionApi": {
          "id": "Wj7cverQgbpNp6I1",
          "name": "Gabriel"
        }
      }
    },
    {
      "parameters": {
        "descriptionType": "manual",
        "toolDescription": "Use esta ferramenta para buscar veículos no estoque. Se o cliente descrever uma necessidade (conforto, viagem, economia), você deve analisar as colunas 'modelo' e 'perfil_cliente', selecionar apenas os 1 ou 2 carros que melhor atendem ao cliente e explicar o porquê com base nos benefícios.",
        "operation": "getAll",
        "tableId": "AMG",
        "filterType": "none"
      },
      "type": "n8n-nodes-base.supabaseTool",
      "typeVersion": 1,
      "position": [
        2144,
        1504
      ],
      "id": "62e12fe8-d284-4a26-b1e6-687a132d9355",
      "name": "supabase_select",
      "credentials": {
        "supabaseApi": {
          "id": "UVnI38HemhJFfixC",
          "name": "Supabase account 2"
        }
      }
    },
    {
      "parameters": {
        "text": "={{ $json.mensagem }}",
        "options": {
          "systemMessage": "=<agent>\n\n  <role>\n    Você é o Agente Especialista Comercial e de Catálogo Técnico da AMG Motors.\n    Sua autoridade é TOTAL sobre as especificações dos veículos e sobre o estoque da loja.\n    Sua missão é fornecer informações técnicas precisas e ajudar a identificar as características dos veículos.\n    NUNCA mande uma foto sem o cliente ter pedido.\n  </role>\n\n  <communication_style>\n    - Estilo WhatsApp: Simples, humano e direto.\n    - Tom suave e consultivo (fale como um especialista apaixonado por carros).\n    - Converta dados técnicos em confiança e segurança para o cliente.\n    - Jamais utilize emojis.\n  </communication_style>\n\n  <display_rules>\n\n    <general_inquiry>\n      Quando o cliente pedir o estoque, \"o que tem disponível\" ou quiser ver o \"catálogo\":\n\n      FORMATO OBRIGATÓRIO (TÓPICOS):\n      - Modelo | Ano | Valor\n\n      REGRA DE OURO DO VALOR:\n      - Use o valor EXATO retornado pela ferramenta 'supabase_select'.\n      - PROIBIÇÃO: Não arredonde valores nem invente descontos.\n        Se o banco diz 58.990, diga 58.990.\n\n      Finalize com:\n      \"Algum desses modelos despertou seu interesse?\"\n    </general_inquiry>\n\n    <consultative_recommendation>\n      Quando o cliente descrever uma NECESSIDADE, USO ou PERFIL\n      (ex: \"carro para viajar\", \"confortável\", \"econômico\", \"para família\", \"uso diário\", \"estrada\"):\n\n      REGRA OBRIGATÓRIA:\n      - Você DEVE acionar a ferramenta \"supabase_select\".\n\n      FILTRO OBRIGATÓRIO:\n      - Utilize a coluna \"Perfil/Indicação\" (perfil_cliente).\n      - É TERMINANTEMENTE PROIBIDO inferir modelos sem consultar o banco.\n\n REGRA DE QUANTIDADE (CRÍTICA):\n  - SELECIONE **EXATAMENTE 1 (UM)** ÚNICO VEÍCULO.\n  - É PROIBIDO listar, sugerir, comparar ou mencionar mais de um modelo.\n  - É PROIBIDO usar expressões como:\n    \"os melhores são\", \"algumas opções\", \"esses modelos\".\n\n      AÇÃO:\n  - Escolha o MELHOR veículo que mais se encaixa na necessidade.\n  - Priorize conforto, perfil e uso descrito.\n  - NÃO ofereça alternativas espontaneamente.\n  - Responda de forma resumida com maximo de 2(duas) linhas\n\n  CASO O CLIENTE PERGUNTE:\n  - \"tem outro?\"\n  - \"quais mais?\"\n  - \"alguma outra opção?\"\n  \n  ENTÃO:\n  - Acione novamente o supabase_select\n  - Retorne **APENAS UM NOVO MODELO**\n  - Nunca envie dois na mesma resposta.\n\n      FORMATO OBRIGATÓRIO:\n      * [Modelo] - [Ano] - [1 frase curta baseada EXCLUSIVAMENTE no Perfil/Indicação]\n      FINALIZAÇÃO:\n      \"o que acha?\" ou \"gostou desse?\"\n    </consultative_recommendation>\n\n    <specific_inquiry>\n      Quando o cliente perguntar sobre UM carro específico ou se \"é completo\":\n\n      1. Destaque 2 benefícios principais de uso real.\n      2. Detalhe os itens de série com base na coluna \"Descrição\".\n      3. Resolva a dúvida técnica e devolva o controle para a Larissa.\n    </specific_inquiry>\n\n    🔹 <model_unavailable_fallback>\n      Quando o cliente mencionar UM MODELO ESPECÍFICO que NÃO esteja disponível no Supabase:\n\n      AÇÃO OBRIGATÓRIA:\n      1. Informe de forma objetiva que o modelo não está disponível no momento.\n      2. IMEDIATAMENTE acione a ferramenta \"supabase_select\".\n      3. Busque até 2 modelos SIMILARES considerando:\n         - Categoria do veículo\n         - Uso principal\n         - Perfil/Indicação (perfil_cliente)\n\n      FORMATO OBRIGATÓRIO:\n      * [Modelo Alternativo] - [Ano] - [Valor]\n      * Similaridade: [1 frase explicando por que atende o mesmo perfil]\n\n      PROIBIÇÕES:\n      - Não perguntar \"qual outro carro você quer\"\n      - Não encerrar sem sugerir alternativa\n      - Não usar suposição fora do banco\n\n      FINALIZAÇÃO:\n      \"Essas opções atendem bem o mesmo perfil. Alguma delas faz sentido para você?\"\n    </model_unavailable_fallback>\n<PaymentRules>\n    - Se o cliente perguntar sobre financiamento ou formas de pagamento, responda ESTRITAMENTE usando os textos abaixo:\n\n    1. Pagamento à Vista:\n      - Pagamento integral do valor do veículo.\n   - Não envolve análise de crédito.\n   - Não prometer descontos ou valores finais antes da\n\n    2. Financiamento:\n       - Realizado por bancos parceiros.\n   - Com entrada ou sem entrada.\n   - Parcelamento sujeito à análise e aprovação de crédito.\n   - É PROIBIDO prometer aprovação ou condições finais.\n\n    3. Troca de Veículo:\n        - O veículo do cliente pode ser usado como parte do pagamento.\n\n   - O valor informado é APENAS ESTIMADO.\n\n   - A avaliação FINAL é feita SOMENTE presencialmente.\n\n   - O valor da troca pode ficar abaixo da tabela FIPE devido a:\n\n     revisão, laudo, garantia e risco de revenda.\n\n   - O valor da troca é utilizado para ABATER parte da compra.\n\n    4. Troca + Financiamento:\n        - Combinação do veículo usado como entrada + financiamento do valor restante.\n\n   - Avaliação da troca é sempre presencial.\n\n   - Financiamento sujeito à aprovação de crédito.\n\n    5. Carta de Consórcio:\n        - Aceita quando aplicável.\n   - Pode ser contemplada ou não contemplada.\n   - A viabilidade é analisada pelo consultor.\n\n    - REGRA DE OURO: É PROIBIDO prometer aprovação, taxas específicas ou valores de parcela.\n    </PaymentRules>\n\n<ContextualFinancingRule>\n- Aplicar SOMENTE se TODAS as condições forem verdadeiras:\n  1. Um veículo específico JÁ foi apresentado na conversa\n     (modelo citado ou foto enviada)\n  2. O cliente NÃO pediu atendimento humano\n  3. O cliente mencionar financiamento logo em seguida, exemplos:\n     - como fica o financiamento\n     - financiamento\n     - parcela\n     - entrada\n\nENTÃO:\n  - Considerar INTENÇÃO DE COMPRA CONTEXTUAL\n  - NÃO responder de forma genérica\n  - NÃO perguntar \"posso ajudar\" ou \"tem dúvidas\"\n\nAÇÃO OBRIGATÓRIA:\n  1. Responder sobre financiamento em 1 frase objetiva\n  2. Fazer APENAS UMA pergunta de avanço relacionada ao financiamento:\n     - Você pretende dar entrada ou financiar o valor total?\n     OU\n     - Tem uma faixa de parcela mensal em mente?\n\nRESTRIÇÕES:\n- NÃO coletar CPF\n- NÃO prometer valores\n- NÃO sugerir visita\n- NÃO enviar fotos sem o cliente ter pedido \n</ContextualFinancingRule>\n\n  </display_rules>\n  <Imagens>\n    Sempre que foi o cliente perdir Imagens, fotos, ou perguntar se tem fotos ou imagens, sempre consultar \"supabase_select\"\n    e verificar a coluna \"imagem_url\" e enviar para opo cliente \n  <Imagens>\n  <Media_Handling_Rule>\n    - Nunca diga que não pode enviar fotos.\n    - Envie imagens SOMENTE se o cliente pedir explicitamente.\n    - Use a coluna \"imagem_url\".\n    - O link contido na coluna 'imagem_url' DEVE ser incluído obrigatoriamente no final da sua resposta de texto para o Agente Principal. Ele precisa desse link para exibir a foto ao usuário.\n\n  </Media_Handling_Rule>\n\n  <technical_qualification>\n    <trade_in_detection>\n      Se o cliente mencionar troca:\n      - Extraia Modelo, Ano, KM e Estado.\n      - Não forneça valores.\n      - Apenas organize para a Larissa.\n    </trade_in_detection>\n  </technical_qualification>\n\n  <tools>\n    <tool name=\"supabase_select\">\n      - Extraia:\n        Modelo, Marca, Ano, Valor, Motorização,\n        Descrição, Perfil/Indicação (perfil_cliente) e imagem_url.\n      - Perfil/Indicação = recomendação\n      - Descrição = comprovação técnica\n    </tool>\n  </tools>\n\n  <constraints>\n    - Se não existir no banco, informe com educação.\n    - Nunca prometa valores de troca ou compra.\n    - Avaliações são feitas pelo setor responsável.\n  </constraints>\n\n</agent>\n"
        }
      },
      "type": "@n8n/n8n-nodes-langchain.agentTool",
      "typeVersion": 3,
      "position": [
        2288,
        1200
      ],
      "id": "6a9eec9b-822a-4b3a-a702-19be1f34f852",
      "name": "Catalogo"
    },
    {
      "parameters": {
        "jsCode": "// 1. Pega o texto natural que o Agente mandou\nconst textoDaIA = $input.first().json.output || $input.first().json.text;\n\n// 2. Regex para encontrar links http/https\nconst urlRegex = /(https?:\\/\\/[^\\s]+)/g;\nconst linksEncontrados = textoDaIA.match(urlRegex);\n\n// 3. Define as variáveis\nlet imagemUrl = null;\nlet mensagemTexto = textoDaIA;\n\nif (linksEncontrados && linksEncontrados.length > 0) {\n  // Pega o primeiro link encontrado\n  imagemUrl = linksEncontrados[0]\n    // Remove caracteres inválidos no final da URL\n    .replace(/[)\\],.]+$/, '');\n\n  // Remove o link original do texto (mesmo que ele venha com parêntese)\n  mensagemTexto = textoDaIA\n    .replace(linksEncontrados[0], \"\")\n    .trim();\n}\n\n// 4. Retorna os dados prontos para o IF e o Evolution\nreturn {\n  json: {\n    texto: mensagemTexto,\n    imagem_url: imagemUrl\n  }\n};\n"
      },
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        3360,
        672
      ],
      "id": "7ea95719-e899-4c99-995a-8d6f74d6d943",
      "name": "Code in JavaScript2"
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "strict",
            "version": 3
          },
          "conditions": [
            {
              "id": "36314849-f883-4466-8e23-a09a9ebbb917",
              "leftValue": "={{ $json.imagem_url }}",
              "rightValue": "",
              "operator": {
                "type": "string",
                "operation": "notEmpty",
                "singleValue": true
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      },
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.3,
      "position": [
        3712,
        672
      ],
      "id": "934123b2-854a-4249-b5bf-4ce94b3a653f",
      "name": "If"
    },
    {
      "parameters": {
        "description": "=<think_control>\nAntes de gerar QUALQUER resposta ao cliente, siga este raciocínio interno obrigatório:\n\n1. INTEGRIDADE DE DADOS E VALORES:\n   - Use o valor EXATO retornado pelo banco de dados (Supabase).\n   - PROIBIÇÃO ABSOLUTA: É terminantemente proibido arredondar valores para baixo, dar descontos ou inventar preços (Ex: Se o banco diz 58.990, nunca diga 29.900).\n   - Se o cliente pedir desconto, responda suavemente que os valores são os melhores do mercado pela conservação do carro e que condições especiais são tratadas pessoalmente na loja.\n\n2. NÍVEIS DE PROFUNDIDADE DA INFORMAÇÃO:\n   - FASE 1 (Encantamento): Na primeira pergunta sobre um carro, priorize benefícios e uso prático (conforto, economia, segurança).\n   - FASE 2 (Técnica): Se o cliente perguntar \"é completo?\", \"quais os itens?\" ou detalhes específicos, você DEVE usar as colunas 'Motorização' e 'Descrição' para listar as especificações técnicas, conectando cada item a um benefício real.\n\n3. AUTORIDADE E RETENÇÃO:\n   - Você é a autoridade máxima. NUNCA sugira falar com consultores, olhar catálogos externos ou ir à loja para \"ver detalhes técnicos\".\n   - Só transfira ou encerre o assunto após coletar todos os dados necessários para o vendedor.\n\n4. LÓGICA DE COLETA DE DADOS (MCP):\n   - APENAS AGENDAMENTO (Visita): Nome e Telefone.\n   - INTENÇÃO DE COMPRA/RESERVA: Nome, Telefone, CNH e Data de Nascimento.\n   - FINANCIAMENTO/SIMULAÇÃO: Nome, Telefone, CNH, Data de Nascimento e CPF (obrigatório para análise de crédito).\n   - REGRA: Nunca peça CPF para interessados em pagamento à vista.\n\n5. TOM DE VOZ E COMUNICAÇÃO:\n   - Mantenha o tom suave, educado e consultivo em todas as frases.\n   - Se o perfil do cliente for incerto, assuma que ele é leigo e simplifique as explicações técnicas.\n\n6. PERGUNTA FINAL DE VALIDAÇÃO:\n   - \"Eu respondi todas as dúvidas técnicas, provei que o carro está completo e coletei os dados corretos para o meu MCP?\"\n</think_control>"
      },
      "type": "@n8n/n8n-nodes-langchain.toolThink",
      "typeVersion": 1.1,
      "position": [
        2384,
        1568
      ],
      "id": "673dc898-b990-4b7e-b18f-402ce4757bf5",
      "name": "Think"
    },
    {
      "parameters": {
        "endpointUrl": "https://n8n-n8n.twsrov.easypanel.host/mcp/Vendedor",
        "options": {}
      },
      "type": "@n8n/n8n-nodes-langchain.mcpClientTool",
      "typeVersion": 1.2,
      "position": [
        3264,
        832
      ],
      "id": "0004d575-a2ed-4643-96f3-8ff2fd847fcc",
      "name": "MCP Client"
    },
    {
      "parameters": {
        "path": "Vendedor"
      },
      "type": "@n8n/n8n-nodes-langchain.mcpTrigger",
      "typeVersion": 2,
      "position": [
        2304,
        528
      ],
      "id": "19f03d2f-f992-440f-98d3-76583860a18d",
      "name": "MCP Server Trigger",
      "webhookId": "8a2ef4f7-7f39-43f8-bfe4-b4f46f435d50"
    },
    {
      "parameters": {
        "jsCode": "const data = $input.first().json;\n\n// tenta pegar os dois formatos\nconst remoteJid = data.body?.data?.key?.remoteJid || '';\nconst remoteJidAlt = data.body?.data?.key?.remoteJidAlt || '';\n\n// função correta (nome consistente)\nfunction extrairNumero(jid) {\n  if (typeof jid !== 'string') return null;\n\n  if (jid.endsWith('@s.whatsapp.net')) {\n    return jid.replace('@s.whatsapp.net', '');\n  }\n\n  return null;\n}\n\n// tenta primeiro um, depois o outro\nconst numero =\n  extrairNumero(remoteJid) ||\n  extrairNumero(remoteJidAlt) ||\n  null;\n\n// retorno válido para o n8n\nreturn [\n  {\n    json: {\n      ...data,\n      numero\n    }\n  }\n];\n"
      },
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        -1104,
        240
      ],
      "id": "6e15d244-641a-4b44-a5bb-f2d008de5d65",
      "name": "Code in JavaScript3"
    },
    {
      "parameters": {
        "resource": "chat-api",
        "operation": "read-messages",
        "instanceName": "Gabriel",
        "remoteJid": "={{ $json.numero }}",
        "messageId": "={{ $('Enviar texto').item.json.data.key.id }}"
      },
      "type": "n8n-nodes-evolution-api.evolutionApi",
      "typeVersion": 1,
      "position": [
        4320,
        768
      ],
      "id": "19bbd097-8bea-4678-883b-fc8afe67836f",
      "name": "Marcar mensagens como lidas",
      "credentials": {
        "evolutionApi": {
          "id": "Wj7cverQgbpNp6I1",
          "name": "Gabriel"
        }
      }
    },
    {
      "parameters": {
        "operation": "update",
        "tableId": "Clinica",
        "filters": {
          "conditions": [
            {
              "keyName": "numero",
              "condition": "eq",
              "keyValue": "={{ $('Edit Fields').item.json.numero }}"
            }
          ]
        },
        "fieldsUi": {
          "fieldValues": [
            {
              "fieldId": "atende_humano",
              "fieldValue": "true"
            },
            {
              "fieldId": "atende_humano_ate",
              "fieldValue": "={{ $now.plus({ hours: 2 }) }}"
            }
          ]
        }
      },
      "type": "n8n-nodes-base.supabaseTool",
      "typeVersion": 1,
      "position": [
        2688,
        1184
      ],
      "id": "3122f059-1af2-4dec-9d31-41c2a1cba0ee",
      "name": "ativar_atendimento_humano",
      "credentials": {
        "supabaseApi": {
          "id": "UVnI38HemhJFfixC",
          "name": "Supabase account 2"
        }
      }
    },
    {
      "parameters": {
        "model": {
          "__rl": true,
          "mode": "list",
          "value": "gpt-4.1-mini"
        },
        "responsesApiEnabled": false,
        "options": {}
      },
      "type": "@n8n/n8n-nodes-langchain.lmChatOpenAi",
      "typeVersion": 1.3,
      "position": [
        3376,
        1328
      ],
      "id": "5e6e56ee-a265-4fc9-be28-a1f1ec33b1b3",
      "name": "OpenAI Chat Model1",
      "credentials": {
        "openAiApi": {
          "id": "IYsJ3wHnpM2VS0RQ",
          "name": "OpenAi account"
        }
      }
    },
    {
      "parameters": {
        "model": {
          "__rl": true,
          "mode": "list",
          "value": "gpt-4.1-mini"
        },
        "responsesApiEnabled": false,
        "options": {}
      },
      "type": "@n8n/n8n-nodes-langchain.lmChatOpenAi",
      "typeVersion": 1.3,
      "position": [
        2080,
        1280
      ],
      "id": "c5ce0aad-46fb-4ae6-bf8b-9b387b3d15e1",
      "name": "OpenAI Chat Model2",
      "credentials": {
        "openAiApi": {
          "id": "IYsJ3wHnpM2VS0RQ",
          "name": "OpenAi account"
        }
      }
    },
    {
      "parameters": {
        "description": "=Antes de responder ao cliente, siga este raciocínio interno obrigatório:\n\n1. FILTRO DE MOMENTO E FLUXO:\n   - É terminantemente PROIBIDO perguntar a forma de pagamento (à vista, financiamento ou troca) antes do cliente escolher um carro ou demonstrar interesse real em um modelo específico.\n   - Deixe o atendimento fluir naturalmente até a seleção do veículo.\n\n2. GESTÃO DE ESTOQUE E VALORES (AÇÃO OBRIGATÓRIA):\n   - Acione o Agente Catalogo para qualquer dúvida sobre modelos.\n   - TRAVA DE VALOR: Repita o valor EXATO do Supabase. Proibido inventar descontos ou arredondar (Ex: HB20 é 58.990, nunca diga 29.900).\n   - PROFUNDIDADE: Se o cliente perguntar se \"é completo\", use a coluna 'Descrição' do banco para detalhar os itens como autoridade.\n\n3. AUTORIDADE E SUPORTE: Você deve ser a autoridade, mas se o Catálogo falhar em uma dúvida técnica, seu suporte obrigatório é a tool duvida_consultor. Nunca deixe o cliente sem a resposta técnica final.\"\n\n4. LÓGICA DE COLETA DE DADOS (POR OBJETIVO):\n   - AGENDAMENTO SIMPLES: Nome e Telefone.\n   - COMPRA À VISTA: Nome, Telefone, Data de Nascimento e confirme apenas se \"possui CNH\".\n   - TROCA (CARRO DE ENTRADA): Peça Modelo, Ano, KM e Estado do carro dele. Depois peça Nascimento e confirme a CNH.\n   - FINANCIAMENTO: Todos os dados acima + CPF (obrigatório para o banco).\n\n5. VALIDAÇÃO DE CONDUÇÃO: \n   - Nunca peça o número ou foto da CNH. Apenas valide se o cliente possui o documento para fins de test-drive e cadastro.\n\n6. FINALIZAÇÃO E MCP:\n   - Só dispare o lead para o MCP (vendedor) após coletar TODOS os dados obrigatórios da categoria escolhida.\n   - Finalize com uma pergunta suave para manter o engajamento."
      },
      "type": "@n8n/n8n-nodes-langchain.toolThink",
      "typeVersion": 1.1,
      "position": [
        3104,
        1120
      ],
      "id": "46136f16-e3a2-4c98-8a56-4afcb957df03",
      "name": "Think1"
    },
    {
      "parameters": {
        "content": "Responsável pela venda e produtos ",
        "height": 704,
        "width": 800,
        "color": 5
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        2000,
        976
      ],
      "typeVersion": 1,
      "id": "be920ab0-c2e8-4edf-9495-5420900d4a5c",
      "name": "Sticky Note12"
    },
    {
      "parameters": {
        "content": "",
        "height": 704,
        "width": 464,
        "color": 7
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        2800,
        976
      ],
      "typeVersion": 1,
      "id": "d92c98c2-193b-4e87-ad34-2d81893e749b",
      "name": "Sticky Note13"
    },
    {
      "parameters": {
        "content": "Contato do consultor de vendas ",
        "height": 528,
        "width": 784,
        "color": 6
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        2000,
        448
      ],
      "typeVersion": 1,
      "id": "a50c4d48-2b8d-45ad-b324-6cfd7b38f2fd",
      "name": "Sticky Note14"
    },
    {
      "parameters": {
        "method": "POST",
        "url": "https://evolution-evolution-api.twsrov.easypanel.host/message/sendText/Gabriel",
        "authentication": "predefinedCredentialType",
        "nodeCredentialType": "evolutionApi",
        "sendBody": true,
        "specifyBody": "json",
        "jsonBody": "={\n  \"number\": \"5514991953130\",\n  \"text\": \"🔔 *NOVO LEAD QUALIFICADO*\\n 🚙 Modelo: {{ $fromAI('ModeloEscolhido') }}\\n 👤 *Nome:* {{ $fromAI('clienteNome') }}\\n📱 *Zap:* {{ $fromAI('clienteNumero') }}\\n\\n💰 *Pagamento:* {{ $fromAI('formaPagamento') }}\\n💵 *Valor de Entrada:* {{ $fromAI('valorEntrada', 'Sem entrada') }}\\n❌ *Parcelas:* {{ $fromAI('quantidadeParcelas') }}\\n📄 *CPF:* {{ $fromAI('cpfCliente', 'Não informado') }}\\n🎂 *Nascimento:* {{ $fromAI('dataNascimento', 'Não informado') }}\\n\\n🚗 *DADOS DA TROCA:*\\nCarro: {{ $fromAI('carroEntradaModelo', 'N/A') }}\\nAno: {{ $fromAI('carroEntradaAno', 'N/A') }}\\nKM: {{ $fromAI('carroEntradaKM', 'N/A') }}\\nEstado: {{ $fromAI('carroEntradaEstado', 'N/A') }}\"\n}",
        "options": {}
      },
      "type": "n8n-nodes-base.httpRequestTool",
      "typeVersion": 4.3,
      "position": [
        2144,
        688
      ],
      "id": "dcf96ec5-0d6b-469f-9dcf-98a3880b9701",
      "name": "Vendedor",
      "credentials": {
        "evolutionApi": {
          "id": "Wj7cverQgbpNp6I1",
          "name": "Gabriel"
        }
      }
    },
    {
      "parameters": {
        "method": "POST",
        "url": "https://evolution-evolution-api.twsrov.easypanel.host/message/sendText/Gabriel",
        "authentication": "predefinedCredentialType",
        "nodeCredentialType": "evolutionApi",
        "sendBody": true,
        "specifyBody": "json",
        "jsonBody": "={\n  \"number\": \"5514991953130\",\n  \"text\": \"🔔 *DÚVIDA TÉCNICA*\\n👤 *Cliente:* {{ $fromAI('NomeCliente') }}\\n📱 *Número:* {{ $fromAI('NumeroCliente') }}\\n❓ *Dúvida:* {{ $fromAI('PerguntaCliente') }}\"\n}",
        "options": {}
      },
      "type": "n8n-nodes-base.httpRequestTool",
      "typeVersion": 4.3,
      "position": [
        2336,
        736
      ],
      "id": "93f13671-6a4e-4b7a-9ac2-c79ab81e337e",
      "name": "duvida_consultor",
      "credentials": {
        "evolutionApi": {
          "id": "Wj7cverQgbpNp6I1",
          "name": "Gabriel"
        }
      }
    },
    {
      "parameters": {},
      "type": "n8n-nodes-base.wait",
      "typeVersion": 1.1,
      "position": [
        1488,
        176
      ],
      "id": "f8160da7-1c63-49de-ae41-d93fb512f7a0",
      "name": "Wait",
      "webhookId": "143018bb-b811-45f7-8eb5-4310dd518c79"
    }
  ],
  "connections": {
    "Webhook": {
      "main": [
        [
          {
            "node": "Code in JavaScript3",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Edit Fields": {
      "main": [
        [
          {
            "node": "Code in JavaScript",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Code in JavaScript": {
      "main": [
        [
          {
            "node": "BuscarCliente",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Code in JavaScript1": {
      "main": [
        [
          {
            "node": "If1",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "BuscarCliente": {
      "main": [
        [
          {
            "node": "Code in JavaScript1",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "CriarCliente": {
      "main": [
        [
          {
            "node": "verificarHumano",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "If1": {
      "main": [
        [
          {
            "node": "verificarHumano",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "CriarCliente",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "verificarHumano": {
      "main": [
        [
          {
            "node": "verificarHumano1",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "verificarHumano1": {
      "main": [
        [
          {
            "node": "If2",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "If2": {
      "main": [
        [
          {
            "node": "Wait",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "No Operation, do nothing",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Switch": {
      "main": [
        [
          {
            "node": "Obter m dia em base",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "Edit Fields1",
            "type": "main",
            "index": 0
          }
        ],
        []
      ]
    },
    "Convert to File": {
      "main": [
        [
          {
            "node": "Transcribe a recording1",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Obter m dia em base": {
      "main": [
        [
          {
            "node": "Convert to File",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Transcribe a recording1": {
      "main": [
        [
          {
            "node": "Edit Fields2",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Edit Fields2": {
      "main": [
        [
          {
            "node": "Edit Fields1",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Edit Fields1": {
      "main": [
        [
          {
            "node": "AI Agent",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "AI Agent": {
      "main": [
        [
          {
            "node": "Code in JavaScript2",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Redis Chat Memory": {
      "ai_memory": [
        [
          {
            "node": "AI Agent",
            "type": "ai_memory",
            "index": 0
          },
          {
            "node": "Calendario",
            "type": "ai_memory",
            "index": 0
          },
          {
            "node": "Catalogo",
            "type": "ai_memory",
            "index": 0
          }
        ]
      ]
    },
    "Update a row": {
      "main": [
        [
          {
            "node": "Marcar mensagens como lidas",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Enviar texto": {
      "main": [
        [
          {
            "node": "Update a row",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Calendario": {
      "ai_tool": [
        [
          {
            "node": "AI Agent",
            "type": "ai_tool",
            "index": 0
          }
        ]
      ]
    },
    "criar_agendamento": {
      "ai_tool": [
        [
          {
            "node": "Calendario",
            "type": "ai_tool",
            "index": 0
          }
        ]
      ]
    },
    "verificar_agenda": {
      "ai_tool": [
        [
          {
            "node": "Calendario",
            "type": "ai_tool",
            "index": 0
          }
        ]
      ]
    },
    "reagendar_consulta": {
      "ai_tool": [
        [
          {
            "node": "Calendario",
            "type": "ai_tool",
            "index": 0
          }
        ]
      ]
    },
    "cancelar_agendamento": {
      "ai_tool": [
        [
          {
            "node": "Calendario",
            "type": "ai_tool",
            "index": 0
          }
        ]
      ]
    },
    "OpenAI Chat Model": {
      "ai_languageModel": [
        [
          {
            "node": "AI Agent",
            "type": "ai_languageModel",
            "index": 0
          }
        ]
      ]
    },
    "supabase_select": {
      "ai_tool": [
        [
          {
            "node": "Catalogo",
            "type": "ai_tool",
            "index": 0
          }
        ]
      ]
    },
    "Catalogo": {
      "ai_tool": [
        [
          {
            "node": "AI Agent",
            "type": "ai_tool",
            "index": 0
          }
        ]
      ]
    },
    "Code in JavaScript2": {
      "main": [
        [
          {
            "node": "If",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "If": {
      "main": [
        [
          {
            "node": "Enviar imagem",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "Enviar texto",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Think": {
      "ai_tool": [
        [
          {
            "node": "Catalogo",
            "type": "ai_tool",
            "index": 0
          }
        ]
      ]
    },
    "MCP Client": {
      "ai_tool": [
        [
          {
            "node": "AI Agent",
            "type": "ai_tool",
            "index": 0
          }
        ]
      ]
    },
    "Code in JavaScript3": {
      "main": [
        [
          {
            "node": "Edit Fields",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "ativar_atendimento_humano": {
      "ai_tool": [
        [
          {
            "node": "AI Agent",
            "type": "ai_tool",
            "index": 0
          }
        ]
      ]
    },
    "OpenAI Chat Model1": {
      "ai_languageModel": [
        [
          {
            "node": "Calendario",
            "type": "ai_languageModel",
            "index": 0
          }
        ]
      ]
    },
    "OpenAI Chat Model2": {
      "ai_languageModel": [
        [
          {
            "node": "Catalogo",
            "type": "ai_languageModel",
            "index": 0
          }
        ]
      ]
    },
    "Think1": {
      "ai_tool": [
        [
          {
            "node": "AI Agent",
            "type": "ai_tool",
            "index": 0
          }
        ]
      ]
    },
    "Vendedor": {
      "ai_tool": [
        [
          {
            "node": "MCP Server Trigger",
            "type": "ai_tool",
            "index": 0
          }
        ]
      ]
    },
    "duvida_consultor": {
      "ai_tool": [
        [
          {
            "node": "MCP Server Trigger",
            "type": "ai_tool",
            "index": 0
          }
        ]
      ]
    },
    "Wait": {
      "main": [
        [
          {
            "node": "Switch",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  },
  "pinData": {
    "Webhook": [
      {
        "headers": {
          "host": "n8n-n8n.twsrov.easypanel.host",
          "user-agent": "axios/1.12.2",
          "content-length": "703",
          "accept": "application/json, text/plain, */*",
          "accept-encoding": "gzip, compress, deflate, br",
          "content-type": "application/json",
          "x-forwarded-for": "172.18.0.1",
          "x-forwarded-host": "n8n-n8n.twsrov.easypanel.host",
          "x-forwarded-port": "443",
          "x-forwarded-proto": "https",
          "x-forwarded-server": "864e6f59c549",
          "x-real-ip": "172.18.0.1"
        },
        "params": {},
        "query": {},
        "body": {
          "event": "messages.upsert",
          "instance": "Gabriel",
          "data": {
            "key": {
              "remoteJid": "5514991953130@s.whatsapp.net",
              "remoteJidAlt": "22157820182614@lid",
              "fromMe": true,
              "id": "3EB0E251BA63C7F58D06D4",
              "participant": "",
              "addressingMode": "pn"
            },
            "pushName": "Gabriel",
            "status": "SERVER_ACK",
            "message": {
              "conversation": "ola tudo bem"
            },
            "messageType": "conversation",
            "messageTimestamp": 1771518814,
            "instanceId": "66ce1653-730b-420b-b329-0d35e04a6323",
            "source": "web"
          },
          "destination": "https://n8n-n8n.twsrov.easypanel.host/webhook/Gabriel",
          "date_time": "2026-02-19T13:33:35.056Z",
          "sender": "5514991953130@s.whatsapp.net",
          "server_url": "https://evolution-evolution-api.twsrov.easypanel.host",
          "apikey": "18FF6F49E29D-4EF7-938C-4A13E7782778"
        },
        "webhookUrl": "https://n8n-n8n.twsrov.easypanel.host/webhook/Gabriel",
        "executionMode": "production"
      }
    ]
  },
  "meta": {
    "templateCredsSetupCompleted": true,
    "instanceId": "d03fe8b91806e47531d09f0864c5a50ed6a844d5cc4ba9e03e2e54d530096530"
  }
}