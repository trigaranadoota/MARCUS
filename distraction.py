from context import context

def check_distraction(app_name):

    distracting_apps = ["instagram", "youtube", "facebook"]

    if context["focus_mode"] and app_name in distracting_apps:

        context["distraction_count"] += 1

        return f"Warning Marcus! {app_name} is distracting you."

    return f"{app_name} opened"