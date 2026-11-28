# Case study (rascunho): DM-AOI — Automação de Orçamentos ITED

Fonte: leitura do repositório `0xdavidmorato/ited-orcamentos` (v9.12.20, 25/11/2026). Os campos marcados com **[confirmar]** dependem de David. Nenhum número foi inventado: os que estão aqui vêm do README e dos relatórios de validação do próprio repositório.

---

## Resumo para o card na home

**DM-AOI · Sistema desktop em Python**
Transforma mapas de quantidades, cotações de fornecedores e catálogos em propostas comerciais ITED prontas a enviar (PDF e Excel), com cálculo de mão de obra, deslocações e margens, tudo auditável.
`Python` `Tkinter` `SQLite` `openpyxl` `PDF parsing` `PyInstaller` · 4 722 testes automatizados

## Contexto

Empresas de telecomunicações que fazem obras ITED (Infraestruturas de Telecomunicações em Edifícios, em Portugal) recebem para cada obra um mapa de quantidades e cotações de vários fornecedores (Televés, Teka, Barpa, Sonepar, R&M, Corning…), cada um com o seu formato de Excel ou PDF. Montar a proposta à mão exige cruzar referências, converter unidades, calcular dias de equipa e deslocações e conferir tudo antes de enviar ao cliente. É lento e propenso a erros caros.

## O que o sistema faz

- **Lê os documentos reais da obra:** mapas de quantidades (XLSX/XLS/XLSB), cotações em Excel e PDF de vários fornecedores, catálogos e desenhos CAD (DXF).
- **Faz o matching técnico** entre o pedido e os artigos cotados ou de catálogo, com compatibilidade técnica, equivalências e alternativas A/B comparáveis.
- **Calcula a mão de obra pela produtividade real:** fusões e certificações FO, conectorização RJ45, montagem de bastidores, passagem de cabos a 750 m/dia-equipa, com precedência para os dias definidos manualmente.
- **Calcula deslocações e estadias** por sede (Porto/Lisboa), quilómetros, viaturas, alojamento e alimentação.
- **Gera a proposta final** em PDF A4 com a identidade da empresa e em Excel com fórmulas vivas.
- **Gere o ciclo comercial:** central de propostas, revisões R01/R02 com o original preservado, comparação de revisões, estados comerciais e conferência pré-emissão.
- **Apoia a Avaliação ITED:** procedimento ANACOM 2024, ficha REF e classes RPC dos cabos.
- **Nunca inventa:** dados ambíguos ficam bloqueados para revisão humana, com evidência e rastreabilidade de cada valor.

## Engenharia (prova de qualidade)

- Cerca de 110 mil linhas de Python em mais de 100 módulos.
- **4 722 testes automatizados** aprovados na última validação integral, sem falhas.
- Versionamento semântico (v9.12.20), changelog e relatório de validação em cada release.
- Distribuído como executável Windows (PyInstaller), com instalação e atualização documentadas.
- Desenvolvido com agentes de IA sob um processo formal: política de validação, auditoria e aprovação humana antes de cada publicação. **É a prova concreta do "IA no processo, engenharia no resultado".**

## Resultado — [confirmar]

- Tempo para montar uma proposta: antes ___ horas, agora ___ minutos.
- Quantas propostas ou obras já passaram pelo sistema?
- Quem usa: empresa (pode ser nomeada?) ou uso interno de David?

## Visual — [confirmar]

A única captura no repositório é a da v9.7 (`docs/imagens/interface_v9_7_1.png`). Para o case study são precisas 3 a 4 capturas atuais **com dados fictícios**: ecrã Nova proposta, central de propostas, revisão/conferência e a proposta PDF gerada.

## Ângulo comercial

Este projeto mostra a clientes de qualquer setor (empreiteiros, eletricistas, prestadores de serviços) que David consegue **automatizar o processo de orçamentação** de um negócio. Daqui sai uma oferta direta: *"Orçamentos automáticos para o seu negócio"*.
