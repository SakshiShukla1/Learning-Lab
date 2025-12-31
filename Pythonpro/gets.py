

# 🔸 Exercise 1: Safe Profile Printer
# 📝 Task: Print user profile info using .get() so the program doesn’t crash even if some data is missing.

# python
# Copy
# Edit
# def show_profile(**info):
#     name = info.get("name", "Unknown")
#     age = info.get("age", "Not given")
#     city = info.get("city", "Not mentioned")
    
#     print(f"Name: {name}")
#     print(f"Age: {age}")
#     print(f"City: {city}")
# Try calling it like:

# python
# Copy
# Edit
# show_profile(name="Sakshi", city="Lucknow")
# 🧠 It should say:

# makefile
# Copy
# Edit
# Name: Sakshi
# Age: Not given
# City: Lucknow
# 🔸 Exercise 2: Movie Ticket Generator 🎬
# 📝 Task: Write a function that prints a movie ticket with optional fields.

# python
# Copy
# Edit
# def movie_ticket(**details):
#     name = details.get("name", "Guest")
#     movie = details.get("movie", "Unknown Movie")
#     seat = details.get("seat", "No seat assigned")
    
#     print(f"🎟️ Movie Ticket 🎟️")
#     print(f"Name: {name}")
#     print(f"Movie: {movie}")
#     print(f"Seat No: {seat}")
# Try calling it like:

# python
# Copy
# Edit
# movie_ticket(name="Sakshi", movie="Inside Out 2")
# 🔸 Exercise 3: Emergency Contact Formatter 🚑
# 📝 Task: Print emergency contact details. If a phone number or relationship is missing, fill with defaults.

# python
# Copy
# Edit
# def emergency_contact(**contact):
#     name = contact.get("name", "Unknown")
#     relation = contact.get("relation", "Not specified")
#     phone = contact.get("phone", "No phone number")
    
#     print(f"Emergency Contact: {name}")
#     print(f"Relation: {relation}")
#     print(f"Phone: {phone}")
# Try calling it like:

# python
# Copy
# Edit
# emergency_contact(name="Mom", phone="1234567890")
