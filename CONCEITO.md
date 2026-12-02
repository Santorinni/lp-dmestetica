# DM Clínica: conceito de redesign (Santorinni)

Demonstração privada e não oficial. Não publicar nem contatar a clínica.

Ver localmente: `node servidor.mjs` e abrir http://localhost:4173

## Auditoria do site atual (dez/2026)

| Item | Encontrado | Fonte |
|---|---|---|
| Cor da marca | `#A1838D` (malva) | variável global do CSS do site |
| Dourado | só no logo | logo |
| Verdes `#28A745` / `#25D366` | botões de WhatsApp, não são identidade | CSS |
| Fontes do site | Roboto e Roboto Slab (padrão do Elementor) | CSS |
| Logo | borboleta/M em moldura oval | `referencias/` |
| WhatsApp | (11) 98109-7016 | site |
| Horário | terça a sábado, 9h às 18h | site |
| Endereço | Alameda Princesa Isabel, 395, Nova Petrópolis, 09771-111 | ficha do Google Maps ligada pelo botão "Rotas" |
| Nota | 5,0 com 134 avaliações (muda com o tempo) | Google Maps |
| "Biomédica Esteta" | letreiro e versão anterior do logo | imagens do site |

Problemas: títulos em caixa alta sem hierarquia, texto do hero sobre a foto, mapa em branco, erros de português ("Bernado", "Skimbooster", "Socias"), botões "Saiba mais" genéricos e formulários duplicados.

## Referência principal: Tona

https://profitize.com.br/build/landing-pages/tona, vista pela página e pelo vídeo de prévia públicos. O prompt e o código pagos não foram acessados.

| Na Tona | Na DM |
|---|---|
| nome da marca gigante atrás da modelo | "linda", do slogan da própria clínica, atrás da modelo recortada |
| cartão de vidro sobre a foto | um único vidro, com a nota do Google |
| vidro que derrete e revela a foto | hero, retrato da clínica, três injetáveis e foto da sala |
| base da foto dissolvida em vidro fosco | textos dos três injetáveis |
| texto que entra em foco | "linda", títulos de seção e frase de abertura |
| modelo em camadas no fechamento | "avaliação gratuita" passa por trás dos cachos no agendamento |

Não copiado: nome, paleta, textos, fotos e ordem das seções. Olhar, Pele e corpo, Galeria e Como chegar ficam sem efeito de vidro, de propósito.

Como funciona: `--gotas` é uma máscara SVG que desce sobre a foto, e `--v` é uma miniatura borrada embutida no HTML. Sem WebGL e sem biblioteca. Ao trocar uma foto com a classe `vidro`, troque também a miniatura `--v`.

## Referências do MotionSites

Vistas pela página e pela prévia pública. Os prompts e o código pagos não foram acessados.

| Template | O que funciona | O que foi adaptado | O que não copiar |
|---|---|---|---|
| [Aesthetic Dental Clinic](https://motionsites.ai/?prompt=aesthetic-dental-clinic) | retrato em close e título grande em linhas deslocadas | hero de tela cheia, CTA junto ao título | moldura arredondada, etiquetas flutuantes, avatares |
| [Editorial Eyewear](https://motionsites.ai/?prompt=editorial-eyewear) | o rosto domina, texto mínimo | silêncio em volta do retrato | textos minúsculos, paleta ácida |
| [Beauty Categories](https://motionsites.ai/?prompt=beauty-categories) | painéis verticais colados | faixa dos injetáveis, que se abre no hover | nomes na vertical, difíceis de ler |
| [Botanical Shadow About](https://motionsites.ai/?prompt=botanical-shadow-about) | uma única frase grande com muito respiro | abertura de "A clínica" | sombra de folhagem |
| [Editorial Collection CTA](https://motionsites.ai/?prompt=editorial-collection-cta) | título à esquerda, imagem que sangra à direita | bloco de agendamento | captura de e-mail |

## Direção criativa

- **Ideia central:** o malva da marca vira a luz da fotografia. No hero e no agendamento, o fundo da foto é a própria cor da clínica.
- **Assinatura:** a palavra "linda" atrás da modelo e o vidro que derrete. A moldura oval do logo recorta o retrato de "A clínica".
- **Cor:** `#A1838D`, duas versões escurecidas da mesma matiz (`#765B65`, `#38292F`) para contraste AA, e papel quase branco. Dourado só no logo.
- **Tipografia:** Italiana nos títulos, pela semelhança com a letra do logo. Ysabeau nos textos, próxima da linha "Clínica de Estética". Ambas são livres (OFL) e servidas localmente.
- **Movimento:** vidro que derrete nas fotos principais, títulos que entram em foco, parallax leve e painéis que se expandem. Tudo desliga com "reduzir movimento".

## Estrutura

Hero, A clínica, Tratamentos (Injetáveis, Olhar, Pele e corpo), Nosso espaço e avaliações, Galeria, Agendamento, Como chegar, Rodapé.

O formulário de agendamento abre o WhatsApp com a mensagem do tratamento escolhido, sem backend.

## Imagens

Da clínica: `clinica-*.webp` e `logo.webp`. Recepção, sala e fachada parecem renders ou montagens, não fotografias.

Ilustrativas (licença Unsplash, trocar pelas da clínica mantendo o nome do arquivo):

| Arquivo | Origem |
|---|---|
| `modelo2-*` | https://unsplash.com/photos/Zscl2b_wrCU (recortada e tonalizada, fundo transparente) |
| `retrato-*` | https://unsplash.com/photos/S5Gipx7uMCU |
| `labios-*` | https://unsplash.com/photos/iVGmPVoi8Rk |
| `botox-*` | https://unsplash.com/photos/GjhkH-Pt99s |
| `skinbooster-*` | https://unsplash.com/photos/rWwuf8yKw4Y |
| `sobrancelhas-*` | https://unsplash.com/photos/fvInY-Gh7sc |
| `limpeza-*` | https://unsplash.com/photos/J6Hg_YH2tFk |
| `massagem-*` | https://unsplash.com/photos/7yeqemd-p90 |
| `cilios-*` | https://unsplash.com/photos/kA74I2XMiSQ |
| `oleo-*` | https://unsplash.com/photos/cU53ZFBr3lk |
| `agendar-*` | https://unsplash.com/photos/Hp-3N5Gl1Ak |

## A confirmar com a clínica

- Telefone: o site usa (11) 98109-7016, mas a ficha do Google mostra (11) 98818-4174.
- Depilação a laser aparece só no nome da ficha do Google. Harmonização facial aparece na ficha e no blog.
- Massagens e tratamentos corporais são citados no site sem lista de serviços.
- Registro profissional (CRBM) e manual de marca: não encontrados.
- Autorização de imagem da foto real de cílios e uso dos nomes nas avaliações.
