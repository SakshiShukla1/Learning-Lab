# numbers = [1,-2, 3, -4, 5, 6, -7 , -8, 9, 10]
# positive_count = 0

# for num in numbers:
#     if num > 0:
#         positive_count += 1
# print("Count of positive nums in the givenlist is: ", positive_count)




# nums = int(input("enter a number: "))
# sum = 0


# for i in range(1, nums+1):
#     if  i%2 == 0:
#         sum += i

# print(sum)




# number = int(input("enter the number: "))

# for i in range(1, 11):
#     if i == 5:
#         continue
#     print(number, "X" , i , " = " , number*i)



# input_str = "Python"
# reversed_str = ""

# for char in input_str:
#     reversed_str = char + reversed_str

# print(reversed_str)



# input_str = str(input("Enter a string: "))


# for char in input_str:
#     if input_str.count(char) == 1:
#         print("First non repeated char is: " , char)
#         break
    



# Factorial

# num = int(input("Enter the number: "))
# fact = 1

# while num > 0:
#     fact *= num
#     num = num - 1

# print("Factorial value of number is: " , fact)




# while True:
#     number = int(input("enter a value between 1 and 10: "))
#     if 1 <= number <= 10:
#         print("Done")
#         break
#     else:
#         print("Invalid number,please try again.")



# number = int(input("enter the number: "))
# is_prime = True

# if number > 1:
#     for i in range(2, number):
#         if(number % i) == 0:
#             is_prime= False
#             break

# print(number, "is a prime number? ", is_prime)




# items = ["apple","banana","grapes","grapes","mango"]

# unique_item = set()

# for item in items:
#     if item in unique_item:
#         print("Duplicate:", item)
#         break
#     unique_item.add(item)



import time

wait_time = 1
max_retries = 5
attempts = 0

while attempts < max_retries:
    print("Attempt", attempts + 1, "-wait_time", wait_time,)
    time.sleep(wait_time)
    wait_time *= 2
    attempts += 1










