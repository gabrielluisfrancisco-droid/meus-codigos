#repita os passos manuais, usando codigo
#2-anotar o nome do primeiro produto
#3-anotar o preço do primeiro produto 
#4-repétir para todos os ptrodutos da pagina 
#5-guardar os dados em um arquivo csv

from selenium import webdriver



#1-entrar no site https://amgbrmotors.com.br/
driver = webdriver.Chrome()
driver.get("https://amgbrmotors.com.br/")
input('')