# Plugin de database (in alpha)

Este pacote é um conjunto de utilitários usados para se conectar e executar operações CRUD em diferentes bancos de dados. Ele utiliza tanto o padrão `unit of work` quanto o princípio I do SOLID baseado em segregação de interfaces. Portanto, cada operação é independente das outras, sendo possível modificar essas operações via extensões ou implementações dessas operações.

## Instalação

Para instalar o plugin, basta executar o seguinte comando:

```bash
npm config set @mosconautas:registry https://npm.pkg.github.com/mosconautas
npm install @mosconautas/database
```

## Contribuindo

Se você quiser contribuir com o projeto, sinta-se à vontade para abrir uma issue ou enviar um pull request no GitHub.

## Licença GPL-3.0

Este projeto está licenciado sob a licença GPL-3.0. Para mais informações, leia o arquivo [LICENSE](LICENSE).
