# def add(num1,num2):
#     return num1+num2

# print(add(4,5))


# def multyply(number1,number2):
#     return number1 * number2

# print(multyply('r',5))
# print(multyply(20,10))
# ptint(multyply(5,'r'))



# import math

# def circle_stats(radius):
#     area =  math.pi * radius ** 2
#     circumference = 2 * math.pi * radius
#     return area,circumference

# a, c = circle_stats(4)

# print("Area: ", a , "Circumference: ", c)



#  Default Parameter

# def greet(name = "Spark"):
#     return "Hello, " + name + " !"

# print(greet("Sakshi"))
# print(greet()) 




#  Lambda Function

# cube = lambda x: x ** 3
# print(cube(3))


#  Passing multiple arguments

# def sum_all(*args):
#     print(args)
#     for i in args:
#         print(i * 2)
#     return sum(args)

# print(sum_all(2, 4, 5, 6))





# def print_kwargs(**kwargs):
#     for key, value in kwargs.items():
#         print(f"{key}: {value}")

# print_kwargs(name="Sakshi", power="great Understandability")
# print_kwargs(name="Sakshi")
# print_kwargs(name="Sakshi", power="Fast learner", enemy="None")



# Generate Function with yield
# Write a generater function that yields even numbers upto a specified limit

# def even_generater(limit):
#     for i in range(2, limit + 1, 2):
#         yield i

# for num in even_generater(10):
#     print(num)



# Recursive Function(calling the function again and again inside the function)

def factorial(n):
    if n == 0:
        return 1
    else:
        return n * factorial(n - 1)
    
print(factorial(5))

    







    










