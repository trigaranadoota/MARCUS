from voice import speak
from commands import process_command
from context import context

speak("Guardian AI activated")

while True:

    command = input("Enter command: ")

    if command == "exit":
        break

    response = process_command(command)

    print(response)

    print(context)

    speak(response)