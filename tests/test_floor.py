import unittest
from floor import introduce


class SpeakingOrder(unittest.TestCase):
    def test_direct_request_skips_moderator(self):
        self.assertFalse(introduce("Пусть первый сам ответит", 2, 0, True))
        self.assertFalse(introduce("Пусть она сама ответит", 2, 1, True))

    def test_delegation(self):
        self.assertTrue(introduce("Дот, передай слово новичку", 0, 3, False))
        self.assertTrue(introduce("С кого начнем?", 2, 1, True))
        self.assertFalse(introduce("Дот, запиши поручение", 0, 2, True))
