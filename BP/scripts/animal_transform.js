import { world, Entity } from "@minecraft/server";

const animals = [
    "minecraft:axolotl",
    "minecraft:cow",
    "minecraft:pig",
    "minecraft:sheep",
    "minecraft:chicken",
    "minecraft:horse",
    "minecraft:donkey",
    "minecraft:llama",
    "minecraft:rabbit",
    "minecraft:armadillo",
    "minecraft:cat",
    "minecraft:goat",
    "minecraft:camel"
]

const summon = (summonId, location) => {
    world.getDimension("overworld").spawnEntity(summonId, location);
};

const replaceMob = (/** @type {Entity}*/victim, location) => {
    if (animals.includes(victim.typeId)) summon("ancient_thirst:withered_animal", location)
    else if (victim.typeId === "minecraft:player") summon("ancient_thirst:corrupted_herobrine", location)
};

world.afterEvents.entityDie.subscribe((event) => {
    try {
        const dead = event.deadEntity;
        const killer = event.damageSource.damagingEntity;
        if (!dead || !killer) return;
        if (killer.matches({
            families: ["withered"]
        })) {
            replaceMob(dead, dead.location)
        }
    }
    catch (e) {

    }
}
);
