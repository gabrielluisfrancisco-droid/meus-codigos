from bs4 import BeautifulSoup

with open('html/tags_ex.html', 'r', encoding="utf-8") as file:
    conteudo = file.read()
ex = BeautifulSoup(conteudo, 'lxml')

tags = ex.find_all(class_='classe-h')

print(tags)
#file.read => Lê o conteúdo do arquivo e retorna como uma string.
#r => Modo de leitura (read).
#encoding="utf-8" => Especifica a codificação do arquivo para garantir que os caracteres sejam lidos corretamente.