// Neon's connection strings say `sslmode=require`. Today `pg` reads that as `verify-full`:
// it checks the database's certificate and its name. From pg 9 it will check neither. This
// asks for the full check by name, so an upgrade cannot weaken it.
//
// A string that says `uselibpqcompat=true` asks for the weaker meaning, and keeps it.

export function verifiedSsl(connectionString: string): string {
	if (/[?&]uselibpqcompat=true(?=&|$)/.test(connectionString)) return connectionString;
	return connectionString.replace(
		/([?&]sslmode=)(?:prefer|require|verify-ca)(?=&|$)/,
		'$1verify-full'
	);
}
