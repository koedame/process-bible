import json
import pathlib
import unittest

HERE = pathlib.Path(__file__).parent


def call(method, path):
    raise NotImplementedError("return (status, body) from your handler, with test data")


def missing(expected, actual, where="body"):
    if isinstance(expected, dict):
        if not isinstance(actual, dict):
            return [f"{where}: expected an object"]
        problems = []
        for key, value in expected.items():
            if key not in actual:
                problems.append(f"{where}.{key}: missing")
            else:
                problems += missing(value, actual[key], f"{where}.{key}")
        return problems
    if isinstance(expected, list):
        if not isinstance(actual, list) or (expected and not actual):
            return [f"{where}: expected a non-empty list"]
        if not expected:
            return []
        return [p for i, item in enumerate(actual) for p in missing(expected[0], item, f"{where}[{i}]")]
    number = (int, float)
    if isinstance(expected, number) and not isinstance(expected, bool):
        same = isinstance(actual, number) and not isinstance(actual, bool)
    else:
        same = type(expected) is type(actual)
    return [] if same else [f"{where}: expected {type(expected).__name__}, got {type(actual).__name__}"]


class Contracts(unittest.TestCase):
    def test_every_contract(self):
        files = sorted(HERE.glob("*.json"))
        self.assertTrue(files, "no contract files found")
        for file in files:
            with self.subTest(contract=file.name):
                contract = json.loads(file.read_text())
                status, body = call(**contract["request"])
                self.assertEqual(status, contract["response"]["status"])
                self.assertEqual(missing(contract["response"].get("body", {}), body), [])

    def test_pending_contracts_are_listed(self):
        pending = sorted(p.name for p in HERE.glob("pending/*.json"))
        if pending:
            self.skipTest("pending: " + ", ".join(pending))


if __name__ == "__main__":
    unittest.main()
