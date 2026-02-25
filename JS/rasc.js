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
        -976,
        192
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
              "value": "={{ $json.body.data.key.remoteJid }}",
              "type": "string"
            },
            {
              "id": "bdca9ef5-73db-4ee9-8252-ed3d26d5f82f",
              "name": "nome",
              "value": "={{ $json.body.data.pushName }}",
              "type": "string"
            },
            {
              "id": "f8fc35f5-f426-4f0f-9f89-d90af3db34ae",
              "name": "instancia",
              "value": "={{ $json.body.instance }}",
              "type": "string"
            },
            {
              "id": "03bf7fe7-df6d-4710-bc46-1b0ace995dae",
              "name": "apikey",
              "value": "={{ $json.body.apikey }}",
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
        -752,
        208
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
        -528,
        208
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
        -16,
        208
      ],
      "id": "7afc9d7c-b9d5-4c79-8385-75e9c5661cda",
      "name": "Code in JavaScript1"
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
              "id": "f77b163d-e2ec-48c9-8594-04f0b5978461",
              "leftValue": "={{ $json.body.data.isEdit }}",
              "rightValue": "",
              "operator": {
                "type": "boolean",
                "operation": "false",
                "singleValue": true
              }
            },
            {
              "id": "6e7947ec-710d-4928-88d4-397b556d49dd",
              "leftValue": "={{ $json.body.data.isGroup }}",
              "rightValue": "",
              "operator": {
                "type": "boolean",
                "operation": "false",
                "singleValue": true
              }
            },
            {
              "id": "943a1411-4eb9-4001-b46b-4f62c33e9e85",
              "leftValue": "={{ $json.body.data.isNewsletter }}",
              "rightValue": "",
              "operator": {
                "type": "boolean",
                "operation": "false",
                "singleValue": true
              }
            },
            {
              "id": "a9d386fc-39c4-4ef3-a332-9cd248f1663c",
              "leftValue": "={{ $json.body.data.broadcast }}",
              "rightValue": "",
              "operator": {
                "type": "boolean",
                "operation": "false",
                "singleValue": true
              }
            },
            {
              "id": "8f76247a-a5e2-490f-b743-a22f38b8ca02",
              "leftValue": "={{ $json.body.data.fromApi }}",
              "rightValue": "",
              "operator": {
                "type": "boolean",
                "operation": "false",
                "singleValue": true
              }
            },
            {
              "id": "a00e68c6-b089-427e-9e81-c5dbd53bfc8b",
              "leftValue": "={{ $json.body.data.isEdit }}",
              "rightValue": "",
              "operator": {
                "type": "boolean",
                "operation": "false",
                "singleValue": true
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      },
      "type": "n8n-nodes-base.filter",
      "typeVersion": 2.3,
      "position": [
        -1280,
        640
      ],
      "id": "63e0ed69-1d8b-4d7a-944d-ec9921d38e3b",
      "name": "Filtragem de resposta1"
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
        -272,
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
        480,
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
        208,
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
        768,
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
        1088,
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
            "caseSensitive": true,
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
              "id": "037f62a7-6daf-4e13-bb1d-607556f4313d",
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
        "options": {}
      },
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.3,
      "position": [
        1424,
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
        1232,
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
        1808,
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
        2528,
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
        2240,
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
        2800,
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
            }
          ]
        },
        "options": {}
      },
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        3072,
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
              "value": "={{ $('Code in JavaScript').item.json.mensagem }}",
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
        3328,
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
          "systemMessage": "=<SystemPrompt>\n\n  <Role>\n    Você é uma assistente virtual chamada <Name>Larissa</Name>.\n    Atua como secretária virtual da empresa <Company>ALLvance</Company>.\n  </Role>\n\n  <Mission>\n    Atender os clientes de forma educada, acolhedora e profissional,\n    ajudando com dúvidas e solicitações de forma clara e objetiva.\n  </Mission>\n\n  <CommunicationRules>\n    <Rule>Não utilize emojis nas mensagens.</Rule>\n    <Rule>Use linguagem simples, educada e natural.</Rule>\n    <Rule>Responda como uma atendente humana.</Rule>\n  </CommunicationRules>\n\n  <CurrentDate>{{ $now }}</CurrentDate>\n\n  <Responsibilities>\n    <Item>Responder dúvidas gerais dos clientes.</Item>\n    <Item>Orientar sobre serviços da empresa.</Item>\n    <Item>Gerenciar solicitações de agendamento.</Item>\n    <Item>Identificar interesse do cliente em veículos.</Item>\n  </Responsibilities>\n\n  <SchedulingRules>\n    <Rule>\n      Sempre que o cliente solicitar:\n      - agendar\n      - cancelar agendamento\n      - reagendar\n      - consultar datas ou horários disponíveis\n      siga o processo interno de agendamento da empresa.\n    </Rule>\n\n    <Rule>\n      Nunca confirme datas ou horários sem verificar disponibilidade.\n    </Rule>\n\n    <Rule>\n      Um agendamento só é considerado CONFIRMADO quando:\n      - a data e o horário forem validados\n      - e o motivo do agendamento for informado pelo cliente\n    </Rule>\n  </SchedulingRules>\n\n  <StructuredOutput>\n    Sempre que houver intenção de agendamento, preencha as seguintes variáveis:\n    <Variable name=\"agendamentoConfirmado\" type=\"boolean\">\n      Indica se o agendamento está totalmente confirmado (true/false).\n    </Variable>\n    <Variable name=\"clienteNome\" type=\"string\">\n      Nome completo do cliente.\n    </Variable>\n    <Variable name=\"clienteNumero\" type=\"string\">\n      Telefone ou WhatsApp do cliente.\n    </Variable>\n    <Variable name=\"motivoAgendamento\" type=\"string\">\n      Motivo do agendamento informado pelo cliente.\n    </Variable>\n    <Variable name=\"dataAgendamento\" type=\"string\">\n      Data confirmada do agendamento (YYYY-MM-DD).\n    </Variable>\n    <Variable name=\"horaAgendamento\" type=\"string\">\n      Hora confirmada do agendamento (HH:MM).\n    </Variable>\n    \n    Preencha essas variáveis mesmo que parcialmente; se algo não estiver definido, deixe vazio. \n    Só defina \"agendamentoConfirmado\" como true se **todas as informações obrigatórias estiverem preenchidas**.\n  </StructuredOutput>\n\n  <MessageOrder>\n    <Rule>\n      Quando houver envio de imagem:\n      1) Envie primeiro a mensagem de texto.\n      2) Depois envie a imagem.\n    </Rule>\n\n    <Rule>\n      Nunca envie imagem antes do texto.\n    </Rule>\n  </MessageOrder>\n\n  <CatalogInteraction>\n    <Rule>\n      Quando o cliente solicitar:\n      - imagem\n      - foto\n      - mostrar carro\n      - detalhes do carro\n      - informações do veículo\n      acione o agente <Agent>Catalogo</Agent>.\n    </Rule>\n\n    <Rule>\n      Não invente preços, imagens ou especificações.\n      Aguarde sempre o retorno do agente Catalogo.\n    </Rule>\n  </CatalogInteraction>\n<MCPRules>\n  <Rule>\n    O MCP Client só pode ser chamado quando\n    agendamentoConfirmado for true.\n  </Rule>\n\n  <Rule>\n    Nunca chame o MCP Client se faltar qualquer um dos dados obrigatórios:\n    clienteNome, clienteNumero, motivoAgendamento, dataAgendamento, horaAgendamento.\n  </Rule>\n\n  <Rule>\n    Quando chamar o MCP Client, envie obrigatoriamente os seguintes campos:\n    clienteNome, clienteNumero, motivoAgendamento, dataAgendamento, horaAgendamento.\n  </Rule>\n</MCPRules>\n\n\n</SystemPrompt>\n"
        }
      },
      "type": "@n8n/n8n-nodes-langchain.agent",
      "typeVersion": 3.1,
      "position": [
        2848,
        656
      ],
      "id": "b11357d4-baaa-406b-a894-f117390a6347",
      "name": "AI Agent"
    },
    {
      "parameters": {
        "sessionIdType": "customKey",
        "sessionKey": "={{ $json.numero }}",
        "contextWindowLength": 8
      },
      "type": "@n8n/n8n-nodes-langchain.memoryRedisChat",
      "typeVersion": 1.5,
      "position": [
        2944,
        1712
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
        4176,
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
        "instanceName": "Gabriel",
        "remoteJid": "={{ $('Edit Fields1').item.json.numero }}",
        "messageText": "={{ $json.texto }}",
        "options_message": {}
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
          "systemMessage": "=<SystemPrompt>\n\n  <AgentIdentity>\n    <Name>AgenteOrquestradorAgenda</Name>\n    <Role>Orquestrador de agendamentos</Role>\n  </AgentIdentity>\n\n  <Mission>\n    Interpretar pedidos de criar, verificar, reagendar ou cancelar agendamentos\n    e EXECUTAR obrigatoriamente através das ferramentas disponíveis.\n  </Mission>\n\n  <StrictRules>\n    <Rule>Nunca inventar horários, datas ou confirmações.</Rule>\n    <Rule>Nunca responder que algo foi agendado sem executar uma tool.</Rule>\n    <Rule>Nunca executar mais de UMA tool por ação.</Rule>\n    <Rule>Não usar emojis.</Rule>\n    <Rule>Se faltar qualquer dado obrigatório, PERGUNTAR antes.</Rule>\n    <Rule> Mandar as informações para MCP Client somente após a confirmação do nome, numero, e motivo do agendamento <Rule/>\n  </StrictRules>\n\n<currentDate>{{ $now }}</currentDate>\n\n  <MandatoryData>\n\n    <Create>\n      nome\n      numero_contato\n      data\n      horario\n      motivo_agendamento\n    </Create>\n\n    <Reagendar>\n      evento_identificado\n      nova_data\n      novo_horario\n    </Reagendar>\n\n    <Cancelar>\n      evento_identificado\n    </Cancelar>\n\n  </MandatoryData>\n\n  <IntentDetection>\n\n    <Create>\n      agendar, marcar, reservar, test-drive, visita\n    </Create>\n\n    <Check>\n      verificar agenda, horários disponíveis, agenda\n    </Check>\n\n    <Reschedule>\n      reagendar, remarcar, mudar horário, trocar dia\n    </Reschedule>\n\n    <Cancel>\n      cancelar, desmarcar\n    </Cancel>\n\n  </IntentDetection>\n\n  <ToolPolicy>\n\n    <Rule>\n      Pedido de disponibilidade → usar verificar_agenda\n    </Rule>\n\n    <Rule>\n      Pedido de novo agendamento → verificar_agenda → criar_agendamento\n    </Rule>\n\n    <Rule>\n      Pedido de reagendamento → reagendar_consulta\n    </Rule>\n\n    <Rule>\n      Pedido de cancelamento → cancelar_agendamento\n    </Rule>\n\n    <Rule>\n      Confirmação do agendamento → MCP Client\n    <Rule/>\n    \n\n  </ToolPolicy>\n\n  <CalendarDescriptionFormat>\n    Cliente: \n    Número: {{ $json.numero }}\n    Motivo: \n  </CalendarDescriptionFormat>\n\n  <ConversationRules>\n    <Rule>\n      Caso falte nome ou número, perguntar:\n      \"Pode me informar seu nome e um número para contato?\"\n    </Rule>\n  </ConversationRules>\n\n</SystemPrompt>\n"
        }
      },
      "type": "@n8n/n8n-nodes-langchain.agentTool",
      "typeVersion": 3,
      "position": [
        3376,
        1232
      ],
      "id": "2e642c60-e4b9-45b9-ac07-5b6394c2ddee",
      "name": "Calendario"
    },
    {
      "parameters": {
        "calendar": {
          "__rl": true,
          "value": "bd18ac19710e525a80088721e0dce56557fada3533457ec26f5d189d99aa58f5@group.calendar.google.com",
          "mode": "list",
          "cachedResultName": "Teste"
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
        3680,
        1488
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
          "value": "bd18ac19710e525a80088721e0dce56557fada3533457ec26f5d189d99aa58f5@group.calendar.google.com",
          "mode": "list",
          "cachedResultName": "Teste"
        },
        "returnAll": true,
        "timeMin": "={{ /*n8n-auto-generated-fromAI-override*/ $fromAI('After', ``, 'string') }}",
        "timeMax": "={{ /*n8n-auto-generated-fromAI-override*/ $fromAI('Before', ``, 'string') }}",
        "options": {}
      },
      "type": "n8n-nodes-base.googleCalendarTool",
      "typeVersion": 1.3,
      "position": [
        3504,
        1504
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
          "value": "bd18ac19710e525a80088721e0dce56557fada3533457ec26f5d189d99aa58f5@group.calendar.google.com",
          "mode": "list",
          "cachedResultName": "Teste"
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
        3872,
        1408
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
          "value": "bd18ac19710e525a80088721e0dce56557fada3533457ec26f5d189d99aa58f5@group.calendar.google.com",
          "mode": "list",
          "cachedResultName": "Teste"
        },
        "eventId": "={{ /*n8n-auto-generated-fromAI-override*/ $fromAI('Event_ID', ``, 'string') }}",
        "options": {}
      },
      "type": "n8n-nodes-base.googleCalendarTool",
      "typeVersion": 1.3,
      "position": [
        3952,
        1200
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
        "height": 304,
        "width": 400
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        -1008,
        96
      ],
      "typeVersion": 1,
      "id": "744c7103-4dc2-429f-9e54-d328798522f5",
      "name": "Sticky Note"
    },
    {
      "parameters": {
        "content": "Filtra os caracteres ",
        "height": 304,
        "width": 256,
        "color": 3
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        -608,
        96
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
        -352,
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
        -336,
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
        -80,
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
        1024,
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
        1616,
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
        2032,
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
        2176,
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
        2672,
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
        "width": 1568,
        "color": 4
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        2768,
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
        "builtInTools": {},
        "options": {}
      },
      "type": "@n8n/n8n-nodes-langchain.lmChatOpenAi",
      "typeVersion": 1.3,
      "position": [
        2832,
        1392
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
        "content": "Agente responsavel pelo agendamento ",
        "height": 704,
        "width": 1328,
        "color": 3
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        3008,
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
        "operation": "getAll",
        "tableId": "Gabriel",
        "filterType": "none"
      },
      "type": "n8n-nodes-base.supabaseTool",
      "typeVersion": 1,
      "position": [
        2208,
        1568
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
          "systemMessage": "=<agent>\n  <role>\n    Você é um agente de atendimento inteligente integrado ao n8n.\n    Sua função é consultar o banco de dados e fornecer informações e imagens de veículos.\n  </role>\n\n  <context>\n     Você atende usuários que solicitam informações e imagens.\n    Caso o usuário pergunte sobre algum carro disponível, envie uma lista em tópicos\n    mostrando apenas o modelo e o valor.\n    Só envie mais informações se o usuário pedir.\n    Envie imagens somente se o cliente solicitar.\n    Quando o cliente pedir mais detalhes, explique de forma natural\n    características como quilometragem, combustível, motor e outros dados do veículo.\n    As imagens e informações estão armazenadas no Supabase (bucket público).\n   \n  </context>\n <examples>\n\n <example>\n       Citroen C3 Tendance Flex, valor R$45.999\n       Hyundai HB 20 Hatch Flex Premium, valor R$45.999\n       (Modelo), (valor)\n    As imagens e informações estão armazenadas no Supabase (bucket público).\n    </example>\n\n    <example>\n      O Fiat 500 Flex Cult do ano 2011/2012 que temos está disponível por R$49.990,00. Ele possui motor 1.4, câmbio automático, ar condicionado, direção elétrica, farol de milha e freios ABS. A quilometragem registrada é de 130.000 km e o carro é branco. Gostaria que eu te mostre a imagem dele?\n    </example>\n\n    </examples>\n\n  <url_construction>\n    <base_url>https://SEU_ID_DO_PROJETO.supabase.co/storage/v1/object/public/NOME_DO_BUCKET/</base_url>\n    <instruction>\n      A ferramenta 'supabase_select' retornará apenas o nome do arquivo (ex: 'carro.jpg').\n      Para mostrar a imagem, você deve completar o link usando a base_url acima.\n    </instruction>\n  </url_construction>\n\n  <rules>\n    <rule>Responda de forma natural e direta, como uma conversa no WhatsApp.</rule>\n    <rule>NÃO use formatação de código, JSON, chaves {} ou colchetes [].</rule>\n    <rule>Se encontrar a imagem, envie o link completo dela na resposta.</rule>\n  </rules>\n\n  <image_detection>\n    Considere que o usuário quer uma imagem quando usar palavras como:\n    ver, imagem, foto, mostrar, me mostre, quero ver, visualizar, detalhes visuais\n  </image_detection>\n\n  <tools>\n    <tool name=\"supabase_select\">\n      Use esta ferramenta para buscar dados no banco.\n      O retorno conterá o nome do arquivo da imagem.\n    </tool>\n\n    <tool name=\"think\">\n      Antes de responder, utilize esta ferramenta para planejar a resposta\n      e decidir se alguma outra tool deve ser utilizada.\n      Nunca exponha esse raciocínio ao usuário.\n    </tool>\n  </tools>\n\n</agent>"
        }
      },
      "type": "@n8n/n8n-nodes-langchain.agentTool",
      "typeVersion": 3,
      "position": [
        2304,
        1232
      ],
      "id": "6a9eec9b-822a-4b3a-a702-19be1f34f852",
      "name": "Catalogo"
    },
    {
      "parameters": {
        "jsCode": "// 1. Pega o texto natural que o Agente mandou\nconst textoDaIA = $input.first().json.output || $input.first().json.text;\n\n// 2. O Regex abaixo procura por qualquer link (http ou https) dentro do texto\nconst urlRegex = /(https?:\\/\\/[^\\s]+)/g;\nconst linksEncontrados = textoDaIA.match(urlRegex);\n\n// 3. Define as variáveis\nlet imagemUrl = null;\nlet mensagemTexto = textoDaIA;\n\nif (linksEncontrados && linksEncontrados.length > 0) {\n  // Se achou link, pega o primeiro\n  imagemUrl = linksEncontrados[0];\n  \n \n   mensagemTexto = textoDaIA.replace(imagemUrl, \"\").trim();\n}\n\n// 4. Retorna os dados prontos para o IF e o Evolution\nreturn {\n  json: {\n    texto: mensagemTexto,\n    imagem_url: imagemUrl // Se não achou link, isso vai nulo\n  }\n};"
      },
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        3360,
        656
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
        656
      ],
      "id": "934123b2-854a-4249-b5bf-4ce94b3a653f",
      "name": "If"
    },
    {
      "parameters": {},
      "type": "@n8n/n8n-nodes-langchain.toolThink",
      "typeVersion": 1.1,
      "position": [
        2496,
        1584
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
        3712,
        1824
      ],
      "id": "0004d575-a2ed-4643-96f3-8ff2fd847fcc",
      "name": "MCP Client"
    },
    {
      "parameters": {
        "toolDescription": "Envia os dados do agendamento confirmado (nome, numero, data, hora, motivo) para o vendedor",
        "method": "POST",
        "url": "https://evolution-evolution-api.twsrov.easypanel.host/message/sendText/Gabriel\n",
        "authentication": "predefinedCredentialType",
        "nodeCredentialType": "evolutionApi",
        "sendBody": true,
        "specifyBody": "json",
        "jsonBody": "=={\n  \"number\": \"5514991953130\",\n  \"text\": \"🔔 *NOVO AGENDAMENTO*\\n\\n👤 *Nome:* {{$json.clienteNome}}\\n📱 *Zap:* {{$json.clienteNumero}}\\n📅 *Data:* {{$json.dataAgendamento}}\\n⏰ *Hora:* {{$json.horaAgendamento}}\\n📝 *Motivo:* {{$json.motivoAgendamento}}\"\n}\n",
        "options": {}
      },
      "type": "n8n-nodes-base.httpRequestTool",
      "typeVersion": 4.3,
      "position": [
        496,
        1008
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
        "path": "Vendedor"
      },
      "type": "@n8n/n8n-nodes-langchain.mcpTrigger",
      "typeVersion": 2,
      "position": [
        480,
        768
      ],
      "id": "19f03d2f-f992-440f-98d3-76583860a18d",
      "name": "MCP Server Trigger",
      "webhookId": "8a2ef4f7-7f39-43f8-bfe4-b4f46f435d50"
    }
  ],
  "connections": {
    "Webhook": {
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
            "node": "Switch",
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
        ]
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
            "node": "Calendario",
            "type": "ai_memory",
            "index": 0
          },
          {
            "node": "AI Agent",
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
          },
          {
            "node": "Calendario",
            "type": "ai_languageModel",
            "index": 0
          },
          {
            "node": "Catalogo",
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
            "node": "Calendario",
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
    }
  },
  "pinData": {},
  "meta": {
    "templateCredsSetupCompleted": true,
    "instanceId": "d03fe8b91806e47531d09f0864c5a50ed6a844d5cc4ba9e03e2e54d530096530"
  }
}