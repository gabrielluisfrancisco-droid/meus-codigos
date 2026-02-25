#1 Criar a Variavel

"""
idade = input("Quantos anos voce tem?")

if int(idade) < 16:
    print("Menor")

elif int(idade) > 16:
    print("Maior")
    
else:
    print("Emacipado")

"""

#2 Buscar a idade de nadador e classificar na tabela:
#7 1    10 14   13 18


idade = input("Ola nadador! quantos anos voce tem?")    

if int(idade) > 4 and int(idade) < 8:
    print("Infantil A")
    
elif int(idade) > 7 and int(idade) < 11:
    print("Infantil A")

elif int(idade) > 10 and int(idade) <14:
    print("Juvenil A")
    
elif int(idade) > 13 and int(idade) <18:
    print("Juvenil B")
else:
    ("Voce não pertence ao grupo de natação")


