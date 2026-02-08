'use server';

import fs from 'fs/promises';
import path from 'path';
import { z } from 'zod';

const dbPath = path.join(process.cwd(), 'db.json');

const UserSchema = z.object({
  id: z.string(),
  password: z.string(),
});

type User = z.infer<typeof UserSchema>;

const DatabaseSchema = z.object({
  users: z.array(UserSchema),
});

type Database = z.infer<typeof DatabaseSchema>;

async function readDb(): Promise<Database> {
  try {
    const data = await fs.readFile(dbPath, 'utf-8');
    return DatabaseSchema.parse(JSON.parse(data));
  } catch (error: any) {
    if (error.code === 'ENOENT') {
      await writeDb({ users: [] });
      return { users: [] };
    }
    console.error('Failed to read or parse DB file:', error);
    throw new Error('Could not access database.');
  }
}

async function writeDb(data: Database) {
  await fs.writeFile(dbPath, JSON.stringify(data, null, 2), 'utf-8');
}

export async function registerUser(credentials: User) {
  const db = await readDb();
  const existingUser = db.users.find(u => u.id === credentials.id);

  if (existingUser) {
    throw new Error('This ID is already taken. Please choose another one.');
  }

  db.users.push(credentials);
  await writeDb(db);
  
  return { id: credentials.id };
}

export async function loginUser(credentials: User) {
  const db = await readDb();
  const user = db.users.find(u => u.id === credentials.id);

  if (!user || user.password !== credentials.password) {
    throw new Error('Invalid ID or password.');
  }
  
  return { id: user.id };
}
