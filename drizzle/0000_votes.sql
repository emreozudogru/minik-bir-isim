CREATE TABLE participants(id TEXT PRIMARY KEY, nickname TEXT NOT NULL, queue TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE votes(person TEXT NOT NULL REFERENCES participants(id), turn INTEGER NOT NULL, pair INTEGER NOT NULL, winner INTEGER NOT NULL, PRIMARY KEY(person,turn), UNIQUE(person,pair));
