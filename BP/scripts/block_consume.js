import { system, world } from "@minecraft/server";
import { massDB } from "./storage.js"

const not_turnable_blocks = [
    "minecraft:bedrock",
    "minecraft:obsidian",
    "minecraft:void",
    "minecraft:structure_block",
    "minecraft:command_block",
    "minecraft:chain_command_block",
    "minecraft:repeating_command_block"

]
const replaceBlock = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ z, /** @type {string} */ blockId) => {
    world.getDimension("overworld").runCommand(`setblock ${x} ${y} ${z} ${blockId}`);
}
system.runInterval(() => {
    for (const entity of world.getDimension("overworld").getEntities({ type: "ancient_thirst:block_consumer_mite" })) {
        const pos = entity.location;
        const blockToTurn = world.getDimension("overworld").getBlock({ x: Math.floor(pos.x), y: Math.floor(pos.y) - 1, z: Math.floor(pos.z) });
        const x = blockToTurn.x,
            y = blockToTurn.y,
            z = blockToTurn.z
        if (blockToTurn && !(blockToTurn.isAir || blockToTurn.isLiquid || not_turnable_blocks.includes(blockToTurn.typeId || blockToTurn.typeId.startswith("ancient_thirst:")))) {
            if (blockToTurn.typeId === "minecraft:grass") replaceBlock(x, y, z, "ancient_thirst:corrupted_soul_ground");
            else replaceBlock(x, y, z, "ancient_thirst:withered_soil");
            massDB.on_block_consume();
        }
    }
}, 60)