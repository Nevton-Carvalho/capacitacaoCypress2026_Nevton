class CadastroDeLivroPage {
	elementos = {
		menuCadastro: '[data-cy="nav-book-form"]',
		campoTitulo: '[data-cy="book-title"]',
		campoAutor: '[data-cy="book-author"]',
		campoIsbn: '[data-cy="book-isbn"]',
		campoCategoria: '[data-cy="book-category"]',
		campoAno: '[data-cy="book-year"]',
		campoQuantidade: '[data-cy="book-quantity"]',
		botaoSalvar: '[data-cy="book-save"]',
		mensagem: '[data-cy="book-message"]',
		menuLivros: '[data-cy="nav-books"]',
		campoBusca: '[data-cy="book-search"]',
		linhasLivros: '[data-cy="book-row"]'
	}

	abrirFormulario(){
		cy.get(this.elementos.menuCadastro).click()
		cy.get(this.elementos.campoTitulo).should('be.visible')
	}

	preencherFormulario(livro){
		cy.get(this.elementos.campoTitulo).clear().type(livro.titulo)
		cy.get(this.elementos.campoAutor).clear().type(livro.autor)
		cy.get(this.elementos.campoIsbn).clear().type(livro.ISBN)
		cy.get(this.elementos.campoCategoria).select(livro.categoria)
		cy.get(this.elementos.campoAno).clear().type(String(livro.ano))
		cy.get(this.elementos.campoQuantidade).clear().type(String(livro.quantidade))
		cy.get(`[data-cy="condition-${livro.condicao}"]`).check()
	}


	salvarLivro(){
		cy.get(this.elementos.botaoSalvar).click()
	}

	validarCadastroComSucesso(){
		cy.get(this.elementos.mensagem)
			.should('be.visible')
			.and('have.text', 'Livro cadastrado com sucesso!')        
	}

    validarCadastroComLivro(texto){
	    cy.get('border-box').should('have.text', 'Orgulho e Preconceito - Cadastro Cypress')
    }

	abrirCatalogoLivros(){
		cy.get(this.elementos.menuLivros).click()
		//cy.get(this.elementos.campoBusca).should('be.visible')
	}

	buscarLivroPorTitulo(titulo){
		cy.get(this.elementos.campoBusca)
			.clear()
			.type(titulo)
			.should('have.value', titulo)
	}

	validarResultadoDaBusca(livro){
		cy.get(this.elementos.linhasLivros)
			.should('have.length', 1)
			.first()
			.within(() => {
				cy.get('td').eq(0)
					.should('contain.text', livro.titulo)
					.and('contain.text', livro.autor)
				cy.get('td').eq(1).should('have.text', livro.categoria)
			})
	}

}export default CadastroDeLivroPage
