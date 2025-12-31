
# # Importing the hashlib module which contains various secure hash and message digest algorithms
# import hashlib

# # Prompting the user to enter a value to encode
# str = input("Enter the value to encode ")

# # Encoding the input string to bytes and creating a SHA-1 hash object
# result = hashlib.sha1(str.encode())

# # Printing a message indicating what the following output represents
# print("The hexadecimal equivalent of SHA1 is : ")

# # Printing the hexadecimal representation of the SHA-1 hash
# print(result.hexdigest())


# Importing the hashlib module which contains various secure hash and message digest algorithms
# import hashlib

# # Creating an MD5 hash object for the byte string 'Hello'
# result = hashlib.md5(b'Hello')

# # Creating another MD5 hash object for the byte string 'Fello'
# result1 = hashlib.md5(b'Fello')

# # Printing a message indicating what the following output represents
# print("The byte equivalent of hash is : ", end ="")

# # Printing the digest (byte equivalent) of the hash object 'result'
# print(result.digest())

# # Printing a message indicating what the following output represents
# print("The byte equivalent of hash is : ", end ="")

# # Printing the digest (byte equivalent) of the hash object 'result1'
# print(result1.digest())


from Crypto.PublicKey import RSA
from Crypto.Cipher import PKCS1_OAEP
import binascii

# Generate RSA key pair (public and private key)
keyPair = RSA.generate(1024)

# Get the public key
pubKey = keyPair.publickey()

# Print the public key components: modulus (n) and exponent (e)
print(f"Public key:  (n={hex(pubKey.n)}, e={hex(pubKey.e)})")

# Export the public key in PEM format and print it
pubKeyPEM = pubKey.export_key()
print(pubKeyPEM.decode('utf-8'))

# Print the private key components: modulus (n) and private exponent (d)
print(f"Private key: (n={hex(keyPair.n)}, d={hex(keyPair.d)})")

# Export the private key in PEM format and print it
privKeyPEM = keyPair.export_key()
print(privKeyPEM.decode('utf-8'))

# Message to be encrypted (convert the string to bytes)
msg = b'Hello Class'

# Encrypt the message using the public key and PKCS1_OAEP
encryptor = PKCS1_OAEP.new(pubKey)
encrypted = encryptor.encrypt(msg)

# Print the encrypted message in hexadecimal format
print("Encrypted:", binascii.hexlify(encrypted).decode('utf-8'))
