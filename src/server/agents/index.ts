import { Agent, AgentConfig } from './Agent';

// Communication graph: who can talk to whom
// Jack and Claude can only talk to Erica
// Erica can talk to both Jack and Claude
const COMMUNICATION_GRAPH: Record<string, string[]> = {
  jack: ['erica'],
  claude: ['erica'],
  erica: ['jack', 'claude'],
};

// Agent configurations
const agentConfigs: AgentConfig[] = [
  {
    id: 'jack',
    name: 'Jack',
    role: 'Barista',
    location: 'The Daily Grind',
    canTalkTo: COMMUNICATION_GRAPH.jack,
  },
  {
    id: 'claude',
    name: 'Claude',
    role: 'Barista',
    location: 'Bean There',
    canTalkTo: COMMUNICATION_GRAPH.claude,
  },
  {
    id: 'erica',
    name: 'Erica',
    role: 'Customer',
    location: 'Mobile',
    canTalkTo: COMMUNICATION_GRAPH.erica,
  },
];

// Create agent instances
const agents: Record<string, Agent> = {};
const agentNames: Record<string, string> = {};

for (const config of agentConfigs) {
  agents[config.id] = new Agent(config);
  agentNames[config.id] = config.name;
}

export const jack = agents.jack;
export const claude = agents.claude;
export const erica = agents.erica;

export { agents, agentNames, COMMUNICATION_GRAPH };
export { Agent } from './Agent';
export type { AgentConfig, TurnResult } from './Agent';
