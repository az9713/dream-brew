import { agents, agentNames, TurnResult } from '../agents';
import { memoryService } from '../services/MemoryService';
import { mentalMemoryService } from '../services/MentalMemoryService';
import {
  getSimulationState,
  updateSimulationState,
  resetSimulation as dbResetSimulation,
  SimulationState,
} from '../db/database';

export interface ExchangeResult {
  location: string;
  barista: TurnResult;
  customer: TurnResult;
  turnNumber: number;
}

export interface SimulationStatus {
  state: SimulationState;
  isComplete: boolean;
}

// Location to barista mapping
const LOCATIONS: Record<string, string> = {
  daily_grind: 'jack',
  bean_there: 'claude',
};

const LOCATION_NAMES: Record<string, string> = {
  daily_grind: 'The Daily Grind',
  bean_there: 'Bean There',
};

export class Orchestrator {
  /**
   * Get current simulation status
   */
  getStatus(): SimulationStatus {
    const state = getSimulationState();
    const isComplete = state.current_turn >= state.max_exchanges * 2;
    return { state, isComplete };
  }

  /**
   * Start a new simulation
   */
  start(maxExchanges: number = 3, imagesEnabled: boolean = false): SimulationStatus {
    dbResetSimulation();
    updateSimulationState({
      is_running: true,
      max_exchanges: maxExchanges,
      images_enabled: imagesEnabled,
      current_location: 'daily_grind',
      current_turn: 0,
    });
    return this.getStatus();
  }

  /**
   * Execute a single turn (one exchange at current location)
   */
  async step(): Promise<ExchangeResult | null> {
    const { state, isComplete } = this.getStatus();

    if (isComplete || !state.is_running) {
      return null;
    }

    const baristaId = LOCATIONS[state.current_location];
    const barista = agents[baristaId];
    const customer = agents.erica;
    const locationName = LOCATION_NAMES[state.current_location];
    const turnNumber = state.current_turn + 1;

    // Barista speaks first
    const baristaResult = await barista.generateResponse(
      'erica',
      'Erica',
      agentNames,
      turnNumber,
      state.images_enabled
    );

    // Customer (Erica) responds
    const customerResult = await customer.generateResponse(
      baristaId,
      barista.name,
      agentNames,
      turnNumber,
      state.images_enabled
    );

    // Update simulation state
    const nextLocation = state.current_location === 'daily_grind' ? 'bean_there' : 'daily_grind';
    updateSimulationState({
      current_turn: turnNumber,
      current_location: nextLocation,
    });

    // Check if simulation is complete
    const newStatus = this.getStatus();
    if (newStatus.isComplete) {
      updateSimulationState({ is_running: false });
    }

    return {
      location: locationName,
      barista: baristaResult,
      customer: customerResult,
      turnNumber,
    };
  }

  /**
   * Pause the simulation
   */
  pause(): void {
    updateSimulationState({ is_running: false });
  }

  /**
   * Resume a paused simulation
   */
  resume(): void {
    const { isComplete } = this.getStatus();
    if (!isComplete) {
      updateSimulationState({ is_running: true });
    }
  }

  /**
   * Reset the simulation
   */
  reset(): void {
    dbResetSimulation();
  }

  /**
   * Update simulation settings
   */
  updateSettings(settings: { imagesEnabled?: boolean; maxExchanges?: number }): void {
    const updates: Partial<SimulationState> = {};
    if (settings.imagesEnabled !== undefined) {
      updates.images_enabled = settings.imagesEnabled;
    }
    if (settings.maxExchanges !== undefined) {
      updates.max_exchanges = settings.maxExchanges;
    }
    updateSimulationState(updates);
  }

  /**
   * Run simulation automatically for N exchanges
   */
  async runAutomatic(
    onExchange?: (result: ExchangeResult) => void
  ): Promise<ExchangeResult[]> {
    const results: ExchangeResult[] = [];

    while (true) {
      const { state, isComplete } = this.getStatus();
      if (isComplete || !state.is_running) {
        break;
      }

      const result = await this.step();
      if (result) {
        results.push(result);
        onExchange?.(result);
      }
    }

    return results;
  }
}

// Singleton instance
export const orchestrator = new Orchestrator();
