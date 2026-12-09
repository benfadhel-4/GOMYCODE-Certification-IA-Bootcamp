import random

print("Bienvenue dans le jeu Devine le nombre !")
print("Je pense à un nombre entre 1 et 100. Peux-tu deviner lequel ?")

nombre_secret = random.randint(1, 100)
proposition = None

while proposition != nombre_secret:
    saisie = input("Saisissez votre proposition : ")
    proposition = int(saisie)

    if proposition > nombre_secret:
        print("Votre proposition est trop élevée. Réessayez.")
    elif proposition < nombre_secret:
        print("Votre proposition est trop basse. Réessayez.")
    else:
        print("Félicitations ! Vous avez deviné le nombre correctement !")