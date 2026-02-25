"""
Exercicios 

Obs: Todos os exercicios devem utilizar a função input,
de forma que o usuario possa determinar os dados de entrada.


1 - aree de um retangulo
2 - area de um quadrado
3 - se o produlto que voce quer avaliar custa (??) reais qual será o valor do mesmo com desconto de (??)%.
4 - area de um circulo - pi = 3,14592
5 - conversão de reais para dolar 
6 - conversão de dolar para reais 

"""
# Exercicio 1 - are do retangulo

"""
print("Calcule a area de um retangulo")

base = input("Qual o tamanho da base do seu retangulo?")
altura = input("Qual o tamanho da altura do seu retangulo?")
area = float(base) * float(altura)

print(f"O seu retangulo possui area: {area} unidade de medida")

"""


# Exercicio 2 - are do quadrado

"""
I = 2 
print("Calcule a area do quadrado")

base = input("Qual a base do quadrado: ")
area = float(base) * 2
print(f"O seu quadrado possui a area de {area}")
"""
# Exercicio valor do desconto 
"""
print("O valor do desconto ")

Valor = input(" Qual o valor do produto:")
Desconto = input("Qual o desconto:")

Valor_desconto = float(Desconto) / 100 * float(Valor)

print(f"Valor do desconto é:{Valor_desconto}")
"""



# Exercicio 4 area do circulo 
"""
print("Calcule a are do circulo! ")

Raio = input("Valor do raio: ")
Area = float(Raio) * float(Raio)

Area2 = float(Area) * 3.14
print(f"O valor da area é: {Area2}")
"""

# Exercicio dolar para real 
"""
print("Calcule o valor do dolar")

Reais = input("O valor do real: ")
Cotação = input("O valor do dolar")
Valor = float(Reais) / float(Cotação)

print(f"O valor do dolar é: {Valor}") 
"""

# Exercicio real para dolar 
"""
Reais = input("Qual o valor do real: ")
Cotação = input("Qual o valor da cotação: ")
Valor = float(Reais) * float(Cotação)

print(f"O valor do real é de: {Valor}")
"""

