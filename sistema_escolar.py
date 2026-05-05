
# --- FUNÇÕES DO SISTEMA ---

def calcular_media(notas):
    """Calcula a média aritmética simples de uma lista de notas."""
    if not notas:
        return 0
    return sum(notas) / len(notas)

def definir_situacao(media):
    """Retorna a string da situação baseada na média."""
    if media >= 7:
        return "Aprovado"
    elif media >= 5:
        return "Recuperação"
    else:
        return "Reprovado"

def validar_nota(mensagem):
    """Garante que o usuário digite um número válido entre 0 e 10."""
    while True:
        try:
            nota = float(input(mensagem).replace(',', '.'))
            if 0 <= nota <= 10:
                return nota
            else:
                print("Erro: A nota deve estar entre 0 e 10.")
        except ValueError:
            print("Erro: Digite apenas números.")

# --- PROGRAMA PRINCIPAL ---

def sistema_escolar():
    lista_alunos = []
   
    print("SISTEMA DE NOTAS CODI")

    while True:
        print("\nMenu:")
        print("1 - Cadastrar Aluno")
        print("2 - Listar Alunos e Resultados")
        print("3 - Sair")
       
        opcao = input("\nEscolha uma opção: ")

        if opcao == "1":
            nome = input("Nome do aluno: ").strip()
            if not nome:
                print("O nome não pode estar vazio!")
                continue

            # Cadastro de 2 notas (conforme requisito)
            n1 = validar_nota(f"Digite a 1ª nota de {nome}: ")
            n2 = validar_nota(f"Digite a 2ª nota de {nome}: ")
           
            notas = [n1, n2]
            media = calcular_media(notas)
            situacao = definir_situacao(media)

            # Criando o dicionário do aluno
            aluno = {
                "nome": nome,
                "notas": notas,
                "media": media,
                "situacao": situacao
            }
           
            lista_alunos.append(aluno)
            print(f" {nome} cadastrado com sucesso!")

        elif opcao == "2":
            if not lista_alunos:
                print("\nNenhum aluno cadastrado ainda.")
            else:
                print("\n" + "="*40)
                print(f"{'ALUNO':<15} | {'MÉDIA':<7} | {'SITUAÇÃO'}")
                print("-" * 40)
                for a in lista_alunos:
                    print(f"{a['nome']:<15} | {a['media']:<7.2f} | {a['situacao']}")
                print("="*40)

        elif opcao == "3":
            print("\nEncerrando o sistema. Bons estudos!")
            break
       
        else:
            print("Opção inválida!")

if __name__ == "__main__":
    sistema_escolar()