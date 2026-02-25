import requests
from bs4 import BeautifulSoup

url = 'https://amgbrmotors.com.br/'
page = requests.get(url)

page

resposta = page.text
soup = BeautifulSoup(resposta, 'html.parser')

nome = soup.find_all("img", {"alt": True})


for i in range (len(nome)):
    print(nome[i].get('alt'))
    

#len = conta o número de itens em uma lista ou string.
#find_all = encontra todas as tags que correspondem aos critérios especificados.
#nome[i].get('alt') = obtém o valor do atributo 'alt' da tag 'img' na posição 'i'.