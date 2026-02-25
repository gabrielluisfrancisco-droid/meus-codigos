import numpy as np

# Dados de entrada (X) e saída esperada (y)
X = np.array([
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1]
])

y = np.array([[0], [1], [1], [0]])  # XOR

# Inicialização dos pesos
np.random.seed(42)
W1 = np.random.rand(2, 3)
b1 = np.random.rand(1, 3)
W2 = np.random.rand(3, 1)
b2 = np.random.rand(1, 1)

# Funções de ativação
def sigmoid(x):
    return 1 / (1 + np.exp(-x))

def sigmoid_derivada(x):
    return x * (1 - x)

# Treinamento
lr = 0.1
for epoca in range(10000):

    # Forward
    z1 = np.dot(X, W1) + b1
    a1 = sigmoid(z1)
    z2 = np.dot(a1, W2) + b2
    output = sigmoid(z2)

    # Erro
    erro = y - output

    # Backpropagation
    d_output = erro * sigmoid_derivada(output)
    erro_hidden = d_output.dot(W2.T)
    d_hidden = erro_hidden * sigmoid_derivada(a1)

    # Atualização dos pesos
    W2 += a1.T.dot(d_output) * lr
    b2 += np.sum(d_output, axis=0, keepdims=True) * lr
    W1 += X.T.dot(d_hidden) * lr
    b1 += np.sum(d_hidden, axis=0, keepdims=True) * lr

# Teste
print("Resultado final:")
print(output.round(2))

print("\nTeste manual:")

teste = np.array([[1, 0]])

z1 = np.dot(teste, W1) + b1
a1 = sigmoid(z1)
z2 = np.dot(a1, W2) + b2
saida = sigmoid(z2)

print(saida.round(3))