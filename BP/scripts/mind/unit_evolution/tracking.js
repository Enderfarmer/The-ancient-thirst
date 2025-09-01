import { world } from "@minecraft/server";
import { deathsDB } from "../../storage.js";

world.afterEvents.entityDie.subscribe((e) => {
    if (e.deadEntity.matches({
        families: ["withered"]
    })) {
        if (e.damageSource.damagingEntity)
            deathsDB.meleepp();
        else if (e.damageSource.damagingProjectile)
            deathsDB.rangedpp()
        else {
            switch (e.damageSource.cause) {
                case "magic":
                    deathsDB.magicpp();
                case "lava":
                    deathsDB.lavapp();
                case "mace_smash":
                    deathsDB.macepp();
                case _:

            }
        }
    }
})