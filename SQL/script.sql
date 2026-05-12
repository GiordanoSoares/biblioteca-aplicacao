-- MySQL Workbench Forward Engineering
-- -----------------------------------------------------
-- Sistema de biblioteca
-- -----------------------------------------------------
--
-- > COMENTÁRIOS GERAIS:
-- > Este script SQL foi gerado com apoio de IA para acelerar a preparação
-- > de um banco de testes do sistema de biblioteca.
-- > O objetivo é poupar tempo na escrita manual do SQL e permitir testar
-- > rapidamente login, dashboard, listagem de livros, CRUD de categorias,
-- > reservas/empréstimos, devolução e geração de PDF.
-- > Ele não substitui o schema do Prisma nem as migrations oficiais do projeto;
-- > serve como arquivo auxiliar de entrega/teste com estrutura e dados iniciais.
-- >
-- > Importante:
-- > Os IDs foram gerados em formato UUID válido para serem aceitos pelas
-- > validações da API feitas com Zod.
--
-- Usuários iniciais:
--   admin@email.com  / 123456
--   client@email.com / 123456
--
-- Banco utilizado:
--   biblioteca
--
-- -----------------------------------------------------

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema `biblioteca`
--
-- > COMENTÁRIOS:
-- > O schema concentra todas as tabelas do sistema de biblioteca.
-- > Foi utilizado utf8mb4 para suportar acentuação e caracteres especiais.
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `biblioteca`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `biblioteca`;

SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;
SET collation_connection = 'utf8mb4_unicode_ci';

-- -----------------------------------------------------
-- Remoção de tabelas anteriores
--
-- > COMENTÁRIOS:
-- > As chaves estrangeiras são desativadas temporariamente para permitir
-- > recriar o banco sem erro de dependência entre tabelas.
-- > A ordem respeita a dependência: Loan depende de User e Book;
-- > Book depende de Category.
-- -----------------------------------------------------
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `Loan`;
DROP TABLE IF EXISTS `Book`;
DROP TABLE IF EXISTS `Category`;
DROP TABLE IF EXISTS `User`;

SET FOREIGN_KEY_CHECKS = 1;

-- -----------------------------------------------------
-- Table `biblioteca`.`User`
--
-- > COMENTÁRIOS:
-- > Armazena os usuários do sistema.
-- > O campo `email` possui índice UNIQUE para impedir contas duplicadas.
-- > O campo `password` armazena senha com hash bcrypt.
-- > O campo `role` define o tipo de usuário:
-- >   admin  = acesso administrativo
-- >   client = acesso de cliente
-- > O ID foi definido como VARCHAR(191) para manter compatibilidade com UUID
-- > utilizado no Prisma.
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `User` (
  `id` VARCHAR(191) NOT NULL,
  `name` VARCHAR(191) NOT NULL,
  `email` VARCHAR(191) NOT NULL,
  `password` VARCHAR(191) NOT NULL,
  `role` VARCHAR(191) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `User_email_key` (`email` ASC)
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Table `biblioteca`.`Category`
--
-- > COMENTÁRIOS:
-- > Armazena as categorias dos livros.
-- > A categoria é usada como agrupamento para facilitar organização,
-- > filtro e cadastro de livros.
-- > O CRUD dessa tabela também é utilizado no front-end administrativo.
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `Category` (
  `id` VARCHAR(191) NOT NULL,
  `name` VARCHAR(191) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Table `biblioteca`.`Book`
--
-- > COMENTÁRIOS:
-- > Armazena os livros da biblioteca.
-- > Cada livro pertence a uma categoria por meio de `categoryId`.
-- > O campo `copies` representa a quantidade de exemplares disponíveis.
-- > O campo `price` foi mantido para exibição e uso em regras/relatórios.
-- >
-- > Restrições:
-- > categoryId referencia Category(id).
-- > ON DELETE RESTRICT impede excluir uma categoria que ainda possui livros.
-- > ON UPDATE CASCADE mantém integridade caso o ID da categoria seja alterado.
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `Book` (
  `id` VARCHAR(191) NOT NULL,
  `title` VARCHAR(191) NOT NULL,
  `description` VARCHAR(191) NULL,
  `author` VARCHAR(191) NOT NULL,
  `categoryId` VARCHAR(191) NOT NULL,
  `copies` INT NOT NULL DEFAULT 1,
  `price` DOUBLE NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  INDEX `Book_categoryId_fkey` (`categoryId` ASC),
  CONSTRAINT `Book_categoryId_fkey`
    FOREIGN KEY (`categoryId`)
    REFERENCES `Category` (`id`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Table `biblioteca`.`Loan`
--
-- > COMENTÁRIOS:
-- > Armazena empréstimos/reservas de livros.
-- > Cada registro relaciona um usuário a um livro.
-- > isActive indica se o empréstimo ainda está em aberto.
-- > startDate registra o início do empréstimo.
-- > endDate registra a previsão de devolução.
-- > returnedAt é preenchido somente quando a devolução é finalizada.
-- >
-- > Regras aplicadas pela API:
-- > - um usuário pode ter no máximo 3 empréstimos ativos;
-- > - um livro só pode ser emprestado se houver exemplares disponíveis;
-- > - a devolução altera isActive para false e preenche returnedAt.
-- >
-- > Restrições:
-- > userId referencia User(id).
-- > bookId referencia Book(id).
-- > ON DELETE RESTRICT evita remover usuários/livros que possuam histórico
-- > de empréstimos vinculado.
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `Loan` (
  `id` VARCHAR(191) NOT NULL,
  `userId` VARCHAR(191) NOT NULL,
  `bookId` VARCHAR(191) NOT NULL,
  `isActive` BOOLEAN NOT NULL DEFAULT TRUE,
  `startDate` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `endDate` DATETIME NOT NULL,
  `returnedAt` DATETIME NULL,
  PRIMARY KEY (`id`),
  INDEX `Loan_userId_fkey` (`userId` ASC),
  INDEX `Loan_bookId_fkey` (`bookId` ASC),
  CONSTRAINT `Loan_userId_fkey`
    FOREIGN KEY (`userId`)
    REFERENCES `User` (`id`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  CONSTRAINT `Loan_bookId_fkey`
    FOREIGN KEY (`bookId`)
    REFERENCES `Book` (`id`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Data for table `biblioteca`.`User`
--
-- > COMENTÁRIOS:
-- > Usuários iniciais para teste do login e das permissões por role.
-- > A senha original de ambos é `123456`, armazenada com bcrypt.
-- > O admin acessa dashboard, categorias, reservas e demais áreas protegidas.
-- > O client representa um usuário comum com acesso limitado.
-- -----------------------------------------------------
START TRANSACTION;
USE `biblioteca`;

INSERT INTO `User` (`id`, `name`, `email`, `password`, `role`) VALUES
('ff977f31-961c-41b7-bf42-e8074aeb3ceb', 'Admin Teste', 'admin@email.com', '$2b$10$XcEyqc6wSacpCiEwVI3biOQYFVojlD5AIRGaCKCqsnJuxG6YGDa0K', 'admin'),
('fd72b163-7f18-4876-af89-f519577c691a', 'Cliente Teste', 'client@email.com', '$2b$10$XcEyqc6wSacpCiEwVI3biOQYFVojlD5AIRGaCKCqsnJuxG6YGDa0K', 'client');

COMMIT;

-- -----------------------------------------------------
-- Data for table `biblioteca`.`Category`
--
-- > COMENTÁRIOS:
-- > Categorias iniciais para testar listagem, busca, criação, edição
-- > e exclusão pelo front-end.
-- -----------------------------------------------------
START TRANSACTION;
USE `biblioteca`;

INSERT INTO `Category` (`id`, `name`) VALUES
('f3caffe9-012a-413e-a33d-3da61620cd1a', 'Tecnologia'),
('be123146-bcbe-4066-8329-6c134ad8c981', 'Romance'),
('0b744b39-e938-40b3-9cee-f4eb80c01a15', 'Educação');

COMMIT;

-- -----------------------------------------------------
-- Data for table `biblioteca`.`Book`
--
-- > COMENTÁRIOS:
-- > Livros iniciais para popular a listagem, detalhes e dashboard.
-- > Foram usadas categorias diferentes para testar relações e filtros.
-- > O campo copies permite testar disponibilidade de exemplares.
-- -----------------------------------------------------
START TRANSACTION;
USE `biblioteca`;

INSERT INTO `Book` (`id`, `title`, `description`, `author`, `categoryId`, `copies`, `price`) VALUES
('4cfea5d8-d9b4-48fd-847e-d481874da1c7', 'Clean Code', 'Livro sobre boas práticas de programação.', 'Robert C. Martin', 'f3caffe9-012a-413e-a33d-3da61620cd1a', 3, 89.90),
('2fa3037a-4915-4b57-bb95-3b3da25065da', 'Dom Casmurro', 'Clássico da literatura brasileira.', 'Machado de Assis', 'be123146-bcbe-4066-8329-6c134ad8c981', 1, 39.90),
('9b99b39a-1a1d-4db0-a702-b2e61cc8d5a9', 'Lógica de Programação', 'Introdução aos fundamentos de lógica e algoritmos.', 'Autor Didático', '0b744b39-e938-40b3-9cee-f4eb80c01a15', 2, 59.90);

COMMIT;

-- -----------------------------------------------------
-- Data for table `biblioteca`.`Loan`
--
-- > COMENTÁRIOS:
-- > Empréstimos iniciais para testar reservas.
-- > O primeiro empréstimo está ativo, permitindo testar finalização de devolução.
-- > O segundo empréstimo já está finalizado, permitindo testar histórico,
-- > status finalizado e geração de PDF.
-- -----------------------------------------------------
START TRANSACTION;
USE `biblioteca`;

INSERT INTO `Loan` (`id`, `userId`, `bookId`, `isActive`, `startDate`, `endDate`, `returnedAt`) VALUES
('862ffd46-42ee-4603-822b-4de607c2da1c', 'fd72b163-7f18-4876-af89-f519577c691a', '4cfea5d8-d9b4-48fd-847e-d481874da1c7', TRUE, '2026-05-10 09:00:00', '2026-05-17 09:00:00', NULL),
('047afc74-abcf-4db6-a864-5b0fa29e166a', 'fd72b163-7f18-4876-af89-f519577c691a', '2fa3037a-4915-4b57-bb95-3b3da25065da', FALSE, '2026-05-01 10:00:00', '2026-05-08 10:00:00', '2026-05-06 15:30:00');

COMMIT;

-- -----------------------------------------------------
-- Finalização
--
-- > COMENTÁRIOS:
-- > As configurações originais do ambiente são restauradas ao final
-- > para evitar interferir em outras execuções do MySQL/MariaDB.
-- -----------------------------------------------------
SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;

-- Fim do script.
