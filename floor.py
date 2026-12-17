"""Keep explicit requests for a direct answer free of moderator commentary."""

import re


def introduce(question, current, speaker, suggested):
    if speaker == 2:
        return False
    q = question.casefold()
    if re.search(
        r"\b(без вступления|без комментариев|молчи|не передавай|сам[аи]? ответ\w*|ответ\w* сам[аи]?)\b",
        q,
    ):
        return False
    if re.search(r"\bпередай(?:те)? (?:теперь )?слово\b", q):
        return True
    return suggested and (current == 2 or bool(re.search(r"\b(?:дот|dot)\b", q)))
