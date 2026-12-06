from datetime import date
from unittest import TestCase

from app.api.v1.shift_assignment_change import plan_shift_change


class ShiftChangePlanTests(TestCase):
    def test_current_assignment_preserves_previous_days(self) -> None:
        self.assertEqual(
            plan_shift_change(date(2026, 11, 1), None, date(2026, 11, 22), date(2026, 11, 22)),
            date(2026, 11, 21),
        )
        self.assertEqual(
            plan_shift_change(date(2026, 11, 1), None, date(2026, 11, 25), date(2026, 11, 22)),
            date(2026, 11, 24),
        )

    def test_future_assignment_can_be_replaced_without_split(self) -> None:
        self.assertIsNone(
            plan_shift_change(date(2026, 12, 1), None, date(2026, 12, 1), date(2026, 11, 22))
        )

    def test_historical_or_past_date_is_rejected(self) -> None:
        with self.assertRaises(ValueError):
            plan_shift_change(
                date(2026, 11, 1), date(2026, 11, 20), date(2026, 11, 22), date(2026, 11, 22)
            )
        with self.assertRaises(ValueError):
            plan_shift_change(date(2026, 11, 1), None, date(2026, 11, 21), date(2026, 11, 22))

    def test_change_must_start_inside_existing_period(self) -> None:
        with self.assertRaises(ValueError):
            plan_shift_change(
                date(2026, 11, 1), date(2026, 11, 30), date(2026, 12, 1), date(2026, 11, 22)
            )
        with self.assertRaises(ValueError):
            plan_shift_change(date(2026, 12, 1), None, date(2026, 12, 2), date(2026, 11, 22))
