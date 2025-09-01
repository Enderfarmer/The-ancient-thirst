import { world, EntityHealthComponent, EntityHurtAfterEvent } from "@minecraft/server";
import { deathsDB } from "../../storage.js";

// Keep a reference to the current subscription
let currentImmunityHandler = null;

export default function evolve() {
    // First clear old handler if one exists
    if (currentImmunityHandler) {
        world.afterEvents.entityHurt.unsubscribe(currentImmunityHandler);
        currentImmunityHandler = null;
    }

    // Decide the new immunity type
    const tactic = deathsDB.get_player_tactic();
    if (!tactic) return; // nothing to evolve against yet

    // Define the new handler
    const handler = (/** @type {EntityHurtAfterEvent} Event */e) => {
        if (e.damageSource.cause === tactic) {
            const health = e.hurtEntity.getComponent("minecraft:health");

            if (!health) return;
            const dmg = e.damage ?? 0;

            // Resist depending on damage
            if (dmg >= 3) {
                health.setCurrentValue(health.currentValue + dmg - 3);
            } else if (dmg > 1) {
                health.setCurrentValue(health.currentValue + 1);
            }
        }
    };

    // Subscribe with the new handler
    world.afterEvents.entityHurt.subscribe(handler);

    // Save reference so we can remove later
    currentImmunityHandler = handler;
}
