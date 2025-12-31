# def log_event(event_type, **info):
#     print(f"Event: {event_type}")
#     for key, value in info.items():
#         print(f"{key}: {value}")

# log_event("Login" , user="Sakshi", ip="19.167.1.2", time="10:00 PM")


# Simple dictionary printer

# def show_details(**args):
#     for key, value in args.items():
#         print(f" {key}: {value}")

# show_details(first_name="Sakshi", last_name="Shukla", roll_number="CS23043", age="18")


# # Custom greeting

# def greet(**person):
#     name = person.get("name", "there")
#     age = person.get("age", "unknown")
#     print(f"Hello {name}, you are {age} years old.")

  



# Calculate bill

def calculate_bill(**args):
    total = 0
    for item , price in args.items():
        print(f"{item}: {price}")
        total += price
    print(f"Total bill: {total}")

calculate_bill(apple=100, banana=60, milk=30)
