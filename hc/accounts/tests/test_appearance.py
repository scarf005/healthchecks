from __future__ import annotations

from django.test.utils import override_settings

from hc.test import BaseTestCase


class AppearanceTestCase(BaseTestCase):
    def setUp(self) -> None:
        super().setUp()
        self.client.login(username="alice@example.org", password="password")

    def test_it_saves_date_format(self) -> None:
        self.client.post("/accounts/profile/appearance/", {"date_format": "iso"})

        self.profile.refresh_from_db()
        self.assertEqual(self.profile.date_format, "iso")

    def test_it_ignores_bad_date_format(self) -> None:
        self.client.post("/accounts/profile/appearance/", {"date_format": "foo"})

        self.profile.refresh_from_db()
        self.assertEqual(self.profile.date_format, "default")

    def test_saving_date_format_keeps_theme(self) -> None:
        self.profile.theme = "dark"
        self.profile.save()

        self.client.post("/accounts/profile/appearance/", {"date_format": "iso"})

        self.profile.refresh_from_db()
        self.assertEqual(self.profile.theme, "dark")

    def test_it_sets_date_format_attribute_on_body(self) -> None:
        self.profile.date_format = "iso"
        self.profile.save()

        r = self.client.get("/accounts/profile/appearance/")
        self.assertContains(r, 'data-date-format="iso"')

    @override_settings(RP_ID="testserver")
    def test_it_formats_dates_in_selected_format(self) -> None:
        self.profile.totp = "0" * 32
        self.profile.totp_created = "2020-01-01T00:00:00+00:00"
        self.profile.save()

        r = self.client.get("/accounts/profile/")
        self.assertContains(r, "configured on Jan 1, 2020")

        self.profile.date_format = "iso"
        self.profile.save()

        r = self.client.get("/accounts/profile/")
        self.assertContains(r, "configured on 2020-01-01")

    def test_it_saves_language(self) -> None:
        r = self.client.post("/accounts/profile/appearance/", {"language": "ko"})

        self.profile.refresh_from_db()
        self.assertEqual(self.profile.language, "ko")
        self.assertContains(r, 'lang="ko"')

    def test_it_ignores_bad_language(self) -> None:
        self.client.post("/accounts/profile/appearance/", {"language": "xx"})

        self.profile.refresh_from_db()
        self.assertEqual(self.profile.language, "")

    def test_it_uses_profile_language(self) -> None:
        self.profile.language = "ko"
        self.profile.save()

        r = self.client.get("/accounts/profile/appearance/")
        self.assertContains(r, "<h2>언어</h2>")

    def test_it_uses_browser_language_by_default(self) -> None:
        r = self.client.get("/accounts/profile/appearance/", HTTP_ACCEPT_LANGUAGE="ko")
        self.assertContains(r, "<h2>언어</h2>")

        r = self.client.get("/accounts/profile/appearance/", HTTP_ACCEPT_LANGUAGE="en")
        self.assertContains(r, "<h2>Language</h2>")
