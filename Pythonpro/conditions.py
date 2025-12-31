# age = int(input("enter your age:"))
# if age < 13 :
#     print("You are a Child")
# elif age >= 13 and age <= 19:
#     print("You are a Teenager")
# elif age  >= 20 and age <= 59:
#     print("You are an adult")
# else:
#     print("You are a Senior")



# ages = int(input("enter your age:"))
# day = str(input("enter the day:"))
# price = 12 if ages >= 18 else 8
# if day == "Wednesday":
#     price = price - 2

# print("Ticket price fo you is $",price)

# marks = int(input("enter ur marks:"))

# if marks >= 101:
#     print("please verify ur marks gain.")
#     exit()

# if marks >= 90:
#     print("Great! u got A grade")
# elif marks >= 80:
#     print("Woww! u got B grade")
# elif marks >= 70:
#     print("Well Done! u got C grade")
# else:
#     print("You got D grade")

# fruit = str(input("enter the fruit:"))
# color = str(input("enter the fruit color:"))

# if fruit == "banana":
#     if color == "yellow":
#         print("ripe")
#     elif color == "green":
#         print("unripe")
#     elif  color == "brown":
#         print("overripe")


# weather = str(input("Heyy! Hows the weather today? "))

# if weather == "sunny":
#     activity = 'Go for a walk'
# elif weather == "Rainy":
#     activity = "Read a book"
# elif weather == "snowy":
#     activity = "Build a snowman"

# print(activity)

# distance = int(input("enter the distance needed to cover:"))

# if distance < 3:
#     transport = "Walk"
# elif distance <= 15:
#     transport = "Bike"
# else:
#     transport = "Car"

# print("AI recommends you the transport of: " , transport)


# order_size = str(input("enterthe order size for ur coffee: "))
# extra_shot = bool(input("Do u want the extra shot of espresso: "))

# if extra_shot:
#     coffee = order_size + "Coffee with an extra shot"
# else:
#     coffee = order_size + " coffee"

# print("Order: ", coffee)



# passwd = input("enter your password: ")

# if len(passwd) < 6:
#     strength = "Weak password"
# elif len(passwd) <= 10:
#     strength = "Medium!"
# else:
#     strength = "Strong Password"

# print("Password Strength: " , strength)


# year = int(input("enter the year: "))

# if (year % 400 == 0) or (year % 4 == 0 and year % 100 != 0):
#     print(year, "is a leap year")
# else:
#     print(year, "is not a leap year")


pet = str(input("what is ur pet: "))
age = int(input("enter ur pet's age: "))

if pet == "dog":
    if age <= 2:
        food = "Puppy food"
    else:
        food = "Senior puppy food"
elif pet == "cat":
    if age >= 5:
        food = "Senior cat food"
    else:
        food = "Baby cat food"


print(food)

