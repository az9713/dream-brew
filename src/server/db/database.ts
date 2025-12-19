import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const DB_PATH = path.join(process.cwd(), 'data', 'agent_dreams.db');

// Ensure data directory exists
const dataDir = path.dirname(DB_PATH);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');

// Initialize schema inline (Next.js doesn't support __dirname for file loading)
const schema = `
-- Agents table
CREATE TABLE IF NOT EXISTS agents (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  location TEXT NOT NULL
);

-- Conversations table
CREATE TABLE IF NOT EXISTS conversations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  agent1_id TEXT NOT NULL,
  agent2_id TEXT NOT NULL,
  speaker_id TEXT NOT NULL,
  dialogue TEXT NOT NULL,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (agent1_id) REFERENCES agents(id),
  FOREIGN KEY (agent2_id) REFERENCES agents(id),
  FOREIGN KEY (speaker_id) REFERENCES agents(id)
);

-- Inner thoughts table
CREATE TABLE IF NOT EXISTS inner_thoughts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  agent_id TEXT NOT NULL,
  thought TEXT NOT NULL,
  image_url TEXT,
  turn_number INTEGER NOT NULL,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (agent_id) REFERENCES agents(id)
);

-- Simulation state table
CREATE TABLE IF NOT EXISTS simulation_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  current_turn INTEGER DEFAULT 0,
  current_location TEXT DEFAULT 'daily_grind',
  is_running INTEGER DEFAULT 0,
  images_enabled INTEGER DEFAULT 0,
  max_exchanges INTEGER DEFAULT 3
);

-- Insert default agents
INSERT OR IGNORE INTO agents (id, name, role, location) VALUES
  ('jack', 'Jack', 'Barista', 'The Daily Grind'),
  ('claude', 'Claude', 'Barista', 'Bean There'),
  ('erica', 'Erica', 'Customer', 'Mobile');

-- Insert default simulation state
INSERT OR IGNORE INTO simulation_state (id, current_turn, current_location, is_running, images_enabled, max_exchanges)
VALUES (1, 0, 'daily_grind', 0, 0, 3);
`;

db.exec(schema);

export interface Agent {
  id: string;
  name: string;
  role: string;
  location: string;
}

export interface Conversation {
  id: number;
  agent1_id: string;
  agent2_id: string;
  speaker_id: string;
  dialogue: string;
  timestamp: string;
}

export interface InnerThought {
  id: number;
  agent_id: string;
  thought: string;
  image_url: string | null;
  turn_number: number;
  timestamp: string;
}

export interface SimulationState {
  id: number;
  current_turn: number;
  current_location: string;
  is_running: boolean;
  images_enabled: boolean;
  max_exchanges: number;
}

// Agent queries
export function getAgent(id: string): Agent | undefined {
  return db.prepare('SELECT * FROM agents WHERE id = ?').get(id) as Agent | undefined;
}

export function getAllAgents(): Agent[] {
  return db.prepare('SELECT * FROM agents').all() as Agent[];
}

// Conversation queries
export function addConversation(agent1Id: string, agent2Id: string, speakerId: string, dialogue: string): void {
  db.prepare(
    'INSERT INTO conversations (agent1_id, agent2_id, speaker_id, dialogue) VALUES (?, ?, ?, ?)'
  ).run(agent1Id, agent2Id, speakerId, dialogue);
}

export function getConversationHistory(agent1Id: string, agent2Id: string, limit: number = 10): Conversation[] {
  return db.prepare(`
    SELECT * FROM conversations
    WHERE (agent1_id = ? AND agent2_id = ?) OR (agent1_id = ? AND agent2_id = ?)
    ORDER BY timestamp DESC
    LIMIT ?
  `).all(agent1Id, agent2Id, agent2Id, agent1Id, limit) as Conversation[];
}

export function clearConversations(): void {
  db.prepare('DELETE FROM conversations').run();
}

// Inner thought queries
export function addInnerThought(agentId: string, thought: string, turnNumber: number, imageUrl?: string): void {
  db.prepare(
    'INSERT INTO inner_thoughts (agent_id, thought, turn_number, image_url) VALUES (?, ?, ?, ?)'
  ).run(agentId, thought, turnNumber, imageUrl || null);
}

export function getRecentThoughts(agentId: string, limit: number = 5): InnerThought[] {
  return db.prepare(`
    SELECT * FROM inner_thoughts
    WHERE agent_id = ?
    ORDER BY timestamp DESC
    LIMIT ?
  `).all(agentId, limit) as InnerThought[];
}

export function clearInnerThoughts(): void {
  db.prepare('DELETE FROM inner_thoughts').run();
}

// Simulation state queries
export function getSimulationState(): SimulationState {
  const row = db.prepare('SELECT * FROM simulation_state WHERE id = 1').get() as {
    id: number;
    current_turn: number;
    current_location: string;
    is_running: number;
    images_enabled: number;
    max_exchanges: number;
  };
  return {
    ...row,
    is_running: Boolean(row.is_running),
    images_enabled: Boolean(row.images_enabled),
  };
}

export function updateSimulationState(updates: Partial<Omit<SimulationState, 'id'>>): void {
  const fields: string[] = [];
  const values: (string | number | boolean)[] = [];

  if (updates.current_turn !== undefined) {
    fields.push('current_turn = ?');
    values.push(updates.current_turn);
  }
  if (updates.current_location !== undefined) {
    fields.push('current_location = ?');
    values.push(updates.current_location);
  }
  if (updates.is_running !== undefined) {
    fields.push('is_running = ?');
    values.push(updates.is_running ? 1 : 0);
  }
  if (updates.images_enabled !== undefined) {
    fields.push('images_enabled = ?');
    values.push(updates.images_enabled ? 1 : 0);
  }
  if (updates.max_exchanges !== undefined) {
    fields.push('max_exchanges = ?');
    values.push(updates.max_exchanges);
  }

  if (fields.length > 0) {
    db.prepare(`UPDATE simulation_state SET ${fields.join(', ')} WHERE id = 1`).run(...values);
  }
}

export function resetSimulation(): void {
  clearConversations();
  clearInnerThoughts();
  updateSimulationState({
    current_turn: 0,
    current_location: 'daily_grind',
    is_running: false,
  });
}

export default db;
