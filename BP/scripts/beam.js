import { world, Entity, EntityScaleComponent } from "@minecraft/server";

function pointBeam(source, target, /** @type {Entity}*/beamEntity) {
    const dx = target.x - source.x;
    const dy = target.y - source.y;
    const dz = target.z - source.z;

    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

    // Scale beam to distance
    /**
     * @type {EntityScaleComponent}
     */
    let scale = beamEntity.getComponent("minecraft:scale");
    // Rotate beam
    const yaw = Math.atan2(dz, dx) * (180 / Math.PI) + 90;
    const pitch = -Math.atan2(dy, Math.sqrt(dx * dx + dz * dz)) * (180 / Math.PI);

    beamEntity.setRotation({ x: pitch, y: yaw });
}
pointBeam({ x: 0, y: 0, z: 0 }, { x: 10, y: 0, z: 0 }, world.getDimension("overworld").spawnEntity("ancient_thirst:beam", { x: 0, y: 0, z: 0 }))