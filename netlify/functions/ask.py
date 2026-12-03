"""Phase 1 placeholder for the read-only Ask endpoint."""


def handler(event: dict[str, object], context: dict[str, object]) -> dict[str, object]:
    """Return an unsupported-response payload until the chatbot phase."""

    del event, context
    return {
        "statusCode": 501,
        "headers": {"Content-Type": "application/json"},
        "body": '{"message":"I cannot answer that from the data yet.","sql":null}',
    }
