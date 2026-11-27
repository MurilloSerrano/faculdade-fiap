custodefabrica= float(input("digite o custo de fabrica: "))

distribuidor = custodefabrica * .28
impostos = custodefabrica * .45

valorTotal = distribuidor + impostos + custodefabrica
print("valor total do carro: ", valorTotal)