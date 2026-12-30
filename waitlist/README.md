# Bitacoral waitlist

Service that stores the emails left on https://bitacoral.com.

## Delete data in production

Run these commands from `waitlist/`. They need access to the AWS project.

```bash
export AWS_PROFILE=lanalog
export DATABASE_URL="auroradsql+psycopg://admin@$(tofu -chdir=../infra/bootstrap output -raw waitlist_database_host)/postgres"
```

### One email, when its owner asks for it

```bash
uv run --with "botocore[crt]" python -m app.delete_email
```

### The whole list, after the launch

This cannot be undone. It deletes the table and creates it again, empty.

```bash
uv run --with "botocore[crt]" alembic downgrade base
uv run --with "botocore[crt]" alembic upgrade head
```

The new table has no permissions. Run the `GRANT` line of
`infra/bootstrap/waitlist_database_role.sql` as `admin` so the service can add emails again.

When you finish, close the terminal or run `unset DATABASE_URL`.
