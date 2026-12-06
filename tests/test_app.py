import unittest

from app import create_app


class PortfolioAppTests(unittest.TestCase):
    def setUp(self):
        self.app = create_app()
        self.app.config.update(TESTING=True)
        self.client = self.app.test_client()

    def test_home_page_loads(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("Developer", response.get_data(as_text=True))

    def test_missing_page_uses_custom_error_template(self):
        response = self.client.get("/does-not-exist")
        self.assertEqual(response.status_code, 404)
        self.assertIn("page not found", response.get_data(as_text=True).lower())


if __name__ == "__main__":
    unittest.main()
