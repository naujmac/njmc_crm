# NJMC CRM 📊

Um sistema de CRM (Customer Relationship Management) leve, focado no uso local com sincronização na nuvem (Google Sheets). O sistema funciona offline armazenando os dados em cache e sincroniza com uma planilha do Google assim que estiver conectado, usando uma API em Apps Script.

## 🚀 Funcionalidades
- **Offline-First**: Funciona perfeitamente sem internet usando cache local (cache.json).
- **Sincronização Cloud**: Sincroniza inserções, edições e exclusões com o Google Sheets em segundo plano.
- **Formato Desktop**: O servidor Flask é embutido e abre automaticamente o navegador, comportando-se como um aplicativo Desktop (pronto para ser compilado com PyInstaller).
- **Testes de Conexão**: Interface para configurar a URL do Webhook do Google Apps Script e testar a comunicação.

## 🛠️ Tecnologias Utilizadas
- **Back-end**: Python (Flask)
- **Front-end**: HTML, CSS, JavaScript (Vanilla)
- **Armazenamento**: JSON local + Google Sheets (via requisições HTTP)
- **Empacotamento**: PyInstaller (para gerar o executável independente)

## 📦 Como rodar
1. Instale as dependências:
   `ash
   pip install flask requests
   `
2. Execute o servidor:
   `ash
   python app.py
   `
3. O aplicativo abrirá automaticamente no seu navegador padrão no endereço http://127.0.0.1:5051.
