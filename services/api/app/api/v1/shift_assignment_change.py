from datetime import date, timedelta


def plan_shift_change(
    current_from: date,
    current_to: date | None,
    new_from: date,
    today: date,
) -> date | None:
    """Return the previous period's new end, or None for an untouched future start."""
    if new_from < today or (current_to is not None and current_to < today):
        raise ValueError("Historical shift assignments cannot be changed")
    if current_to is not None and new_from > current_to:
        raise ValueError("The change must start within the existing assignment")
    if current_from > today:
        if new_from != current_from:
            raise ValueError("A future assignment must be changed from its start date")
        return None
    if new_from < current_from:
        raise ValueError("The change cannot start before the assignment")
    if new_from == current_from:
        return None
    return new_from - timedelta(days=1)
