# Odd number generater

def odd_generater(limit):
    for i in range(1, limit + 1, 2):
        yield i

for num in odd_generater(10):
    print(num)



# Infinite Counter

def counter():
    i = 1
    while True:
        yield i
        i += 1

for num in counter():
    print(num)


# Square generater

def square_generater(n):
    for i in range(1, n+1):
        yield i ** 2

for square in square_generater(10):
    print(square)




