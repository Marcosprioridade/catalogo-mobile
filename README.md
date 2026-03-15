# 📱 Catálogo Mobile - Trabalho Prático

Projeto desenvolvido em **React Native (Expo)** como parte da disciplina de Desenvolvimento Mobile.  
Este app simula um catálogo de produtos com login, listagem por categorias e detalhes de cada item.

---

## 🚀 Funcionalidades

- Tela de **Login** com validação e armazenamento temporário de dados (Redux Toolkit).
- Tela de **Produtos** separada por abas:
  - **MASCULINO**
  - **FEMININO**
- Tela de **Detalhes** com:
  - Nome
  - Imagem
  - Descrição
  - Preço com desconto e preço original riscado
- **Logout funcional** que limpa o estado global.

---

## 🛠️ Tecnologias utilizadas

- [React Native](https://reactnative.dev/) com [Expo](https://expo.dev/)
- [Axios](https://axios-http.com/) para consumo de API
- [Redux Toolkit](https://redux-toolkit.js.org/) para gerenciamento de estado global
- [React Navigation](https://reactnavigation.org/) com Expo Router

---

## 📂 Estrutura do projeto
src/ └── store/        
# Redux Toolkit (userSlice, store) 
└── services/    
 # Configuração do Axios app/ 
 ├── _layout.tsx   
 # Layout principal com Provider 
 ├── login.tsx     
 # Tela de login 
 ├── produtos.tsx  
 # Listagem com abas 
 └── detalhes/    
  # Tela de detalhes


---

## ▶️ Como executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/seuusuario/catalogo-mobile.git



2. instale as dependências:
   
   npm install

3. execute o projeto

   npx expo start


3. Prints

# Prints Telas

[tela login](assets/images/tela-login.png)
[tela Produtos](assets/images/Tela_Produtos.png)
[tela /masculino/sapato](assets/images/Produtos_masculino_sapato.png)
[tela Camisas_masculino](assets/images/Produtos_Masculino_camisas.png)
[Tela relogio/Masculino](assets/images/Produto_Masculino_s.png)
[tela relogio_fem](assets/images/Prod_Fem_vestido.png)
[tela vestido_fem](assets/images/Prod_Fem_vestido.png)
[tela joia_fem](assets/images/Prod_Fem_Jóias.png)
[tela bolsa_Fem](assets/images/Prod_Fem_bolsas.png)
