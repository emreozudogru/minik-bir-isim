CREATE TABLE family_participants(id TEXT PRIMARY KEY, nickname TEXT NOT NULL, queue TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE family_votes(person TEXT NOT NULL REFERENCES family_participants(id), turn INTEGER NOT NULL, pair INTEGER NOT NULL, winner INTEGER NOT NULL, PRIMARY KEY(person,turn), UNIQUE(person,pair));
