import tempfile, unittest, os
from unittest.mock import patch
from notes import state


class Notebook(unittest.TestCase):
    def test_new_project_keeps_its_tasks(self):
        with tempfile.TemporaryDirectory() as root, patch.dict(
            os.environ, NOTES_DIR=root
        ):
            assignment = dict(project="", tasks=[dict(owner=3, task="Write a tagline")])
            state(False, assignment)
            state(False, assignment)
            state(False, dict(project="Autumn", tasks=[]))
            self.assertEqual(state(False)["name"], "Autumn")
            self.assertEqual(len(state(False)["tasks"]), 1)
            self.assertEqual(state(True)["tasks"], [])
