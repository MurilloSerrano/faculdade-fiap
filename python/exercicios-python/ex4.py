segundos = int(input("digite quantos segundos: "))

horas = segundos // 3600
minutos = (segundos % 3600) /60

print(f"seu, {segundos} equivale a, {horas}, horas e, {minutos}")


