votosbrancos = int(input("digite os votos: "))
votosnulos = int(input("digite os votos: "))
votosvalidos = int(input("digite os votos: "))

totaldevotos=  (votosbrancos + votosnulos + votosvalidos)

print(f"{(votosbrancos/totaldevotos)*100} {(votosnulos/totaldevotos)*100} {(votosvalidos/totaldevotos)*100}")