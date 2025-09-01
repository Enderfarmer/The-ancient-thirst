import { world, system } from "@minecraft/server";

world.beforeEvents.playerBreakBlock.subscribe((event) => {
    const blockAbove = event.block.above();
    const blockUnder = event.block.below();
    if (event.block.typeId === "ancient_thirst:haunted_huskwood") {
        if (blockAbove.typeId === "ancient_thirst:corrupted_huskwood" && blockUnder.typeId === "ancient_thirst:corrupted_huskwood") {
            event.cancel = true;
            event.player.sendMessage("The stem supports the core.")
        } else {
            const location = event.block.location;
            const dimension = event.dimension;
            const player = event.player;
            system.run(() => {
                dimension.spawnEntity("ancient_thirst:huskwood_watcher", location);
                player.sendMessage("You disturbed the huskwood...  ")
            })
        }
    }
})
