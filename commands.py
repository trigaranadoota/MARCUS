from context import context
from distraction import check_distraction
def process_command(cmd):

    if "focus mode" in cmd:

        context["focus_mode"] = True
        context["current_task"] = "study"

        return "Focus mode activated"

    elif "stop focus" in cmd:

        context["focus_mode"] = False

        return "Focus mode stopped"
    elif "open instagram" in cmd:

        return check_distraction("instagram")

    elif "open youtube" in cmd:

        return check_distraction("youtube")
    else:
        return "Command not recognized"