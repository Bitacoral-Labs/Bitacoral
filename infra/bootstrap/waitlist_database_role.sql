-- Database user of the waitlist Lambda function.
-- It can add emails, but it cannot read, change or delete them.

CREATE ROLE waitlist WITH LOGIN;

AWS IAM GRANT waitlist TO 'arn:aws:iam::244250203330:role/bitacoral-waitlist-role';

GRANT INSERT ON waitlist_entries TO waitlist;
