import customtkinter as ctk
#Configuração aparencia
ctk.set_appearance_mode('dark')

#Criação das funções de funcionalidade
def validar_login():
    usuario = campo_usuario.get()
    senha = campo_senha.get()
    
    #verificar se o usuario é x e a senha x
    if usuario == 'Gabriel' and senha == '1420':
        resultado_login.configure(text='login feito com sucesso!',text_color='green')
    else:
        resultado_login.configure(text='login incorreto',text_color='red')
#Criação da janela principal
app = ctk.CTk()
app.title('Sitema de login')
app.geometry('300x300')

#criação dos campos 


#label = subtitulo
label_usuario = ctk.CTkLabel(app,text='Usuario')
label_usuario.pack(pady=10)
#entry = entrada da informação igual input 
campo_usuario = ctk.CTkEntry(app,placeholder_text='Digite seu usuario')
campo_usuario.pack(pady=10)

#label = subtitulo
label_usuario = ctk.CTkLabel(app,text='Senha')
label_usuario.pack(pady=10)
#entry = entrada da informação igual input 
campo_senha = ctk.CTkEntry(app,placeholder_text='Digite sua senha')
campo_senha.pack(pady=10)

#button = botão click 
botao_login = ctk.CTkButton(app,text='Login',command =validar_login)
botao_login.pack(pady=10)
#campo feedback de login
resultado_login = ctk.CTkLabel(app,text='')
resultado_login.pack(pady=10)

#Crialção das funções de funcinalidades

#Iniciar a aplicação 
app.mainloop()