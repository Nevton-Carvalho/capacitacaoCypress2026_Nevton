/// <reference types="cypress" />

import CadastroDeLivroPage from "../../support/pages/cadastrodeLivroPage";
import LoginPage from "../../support/pages/loginPage";
import PortalPage from "../../support/pages/portalPage";

describe('Cadastro de Livro usando page objects', () => {
    const cadastroDeLivroPage = new CadastroDeLivroPage();
    const loginPage = new LoginPage();
    const portalPage = new PortalPage();

    beforeEach(() => {
        cy.visit('/index.html', {
            onBeforeLoad(window) {
                window.localStorage.clear();
            }
        });

        cy.fixture('usuarios').then((usuarios) => {
            loginPage.preencherCampoEmail(usuarios.valido.email);
            loginPage.preencherCampoSenha(usuarios.valido.senha);
        });

        loginPage.clicarNoBotaoEntrar();
    });
    
    it('cadastra um novo livro de Romance e confirma a inclusão', () => {
        cy.fixture('livros').then((livros) => {
            const livro = livros.romance;

            cadastroDeLivroPage.abrirFormulario();
            cadastroDeLivroPage.preencherFormulario(livro);
            cadastroDeLivroPage.salvarLivro();
            cadastroDeLivroPage.validarCadastroComSucesso();
            cadastroDeLivroPage.abrirCatalogoLivros();
            cadastroDeLivroPage.validarCadastroComLivro('texto');
        });
    });

    xit('pesquisa e localiza o livro de Romance no catálogo', () => {
        cy.fixture('livros').then((livros) => {
            const livro = livros.romance;

            //cadastroDeLivroPage.abrirFormulario();
            //cadastroDeLivroPage.preencherFormulario(livro);
            //cadastroDeLivroPage.salvarLivro();
            //cadastroDeLivroPage.validarCadastroComSucesso();
            cadastroDeLivroPage.abrirCatalogoLivros();
            cadastroDeLivroPage.buscarLivroPorTitulo(livro.titulo);
            cadastroDeLivroPage.validarResultadoDaBusca(livro);
        });
    });

});