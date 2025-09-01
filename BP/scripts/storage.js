import { world } from "@minecraft/server";
import evolve from "./mind/unit_evolution/evolve.js"

export default class Storage {

    new(/** @type {string} */root) {
        this.root = "ancient_thirst:" + root;
        world.setDynamicProperty(root)
    };
    setprop(prop, val) {
        var value;
        if (typeof prop !== "string") value = JSON.parse(world.getDynamicProperty(this.root));
        else value = world.getDynamicProperty(this.root);
        value[prop] = val;
        world.setDynamicProperty(JSON.stringify(value));
    }
    getprop(prop) {
        if (typeof prop !== "string") return JSON.parse(world.getDynamicProperty(this.root));
        else return world.getDynamicProperty(this.root);
    }
}
class MassStorage extends Storage {
    root = "ancient_thirst:mass";
    /**
     * @returns {number} The mass of the infection
     */
    new() {
        this.mass = this.mass ?? 0;
        this.stage = this.stage ?? 0;
        this.mass_checkpoint = this.mass_checkpoint ?? 0;
    }
    get mass() {
        return this.getprop("mass");
    };
    set mass(value) {
        this.setprop("mass", value);
    };
    /**
     * @returns {number} The stage of the infection
     */
    get stage() {
        return this.getprop("stage");
    };
    set stage(value) {
        this.setprop("stage", value);
    };
    /**
     * @returns {number} The mass checkpoint which must be exceeded by some amount for evolution to happen
     */
    get mass_checkpoint() {
        return this.getprop("checkpoint");
    };
    set mass_checkpoint(value) {
        this.setprop("checkpoint", value);
    }
    on_block_consume() {
        this.mass += 5;
        this.on_mass_change();
    };
    on_block_break() {
        this.mass -= 4;
        this.on_mass_change();
    };
    on_block_rehydrate() {
        this.mass -= 5;
        this.on_mass_change();
    };
    on_animal_consume() {
        this.mass += 8;
        this.on_mass_change();
    };
    on_mass_change() {
        if (Math.random() > 0.4) {
            if (this.mass > 100) {
                this.stage = 1;
            };
            if (this.mass > 1000) {
                this.stage = 2;
            };
            if (this.mass > 5000) {
                this.stage = 3;
            };
        };
        if (this.mass >= this.mass_checkpoint + 600 || this.mass <= this.mass_checkpoint - 200) {
            evolve();
            this.mass_checkpoint = this.mass;
        };
    }
};
class UnitDeathsDB extends Storage {
    root = "ancient_thirst:unitdeathdb";
    get_player_tactic() {
        if (massDB.stage >= 2) {
            let maxNum = 0;
            let maxName = null;
            let attacks = {
                melee: this.getprop("melee"),
                ranged: this.getprop("ranged"),
                magic: this.getprop("magic"),
                lava: this.getprop("lava"),
                mace_smash: this.getprop("mace")
            };
            for (let i = 0; i < 5; i++) {
                if (maxNum < attacks[Object.keys(attacks)[i]]) {
                    maxNum = attacks[Object.keys(attacks)[i]];
                    maxName = Object.keys(attacks)[i];
                }
            };
            return maxName
        };
        return null;
    };
    reset_player_tactic() {
        this.setprop("melee", 0);
        this.setprop("ranged", 0);
        this.setprop("magic", 0);
        this.setprop("lava", 0);
        this.setprop("mace", 0)
    }
    meleepp() {
        this.setprop(this.getprop("melee") + 1)
    };
    rangedpp() {
        this.setprop(this.getprop("ranged") + 1)
    };
    magicpp() {
        this.setprop(this.getprop("magic") + 1)
    };
    lavapp() {
        this.setprop(this.getprop("lava") + 1)
    };
    macepp() {
        this.setprop(this.getprop("mace") + 1)
    };
}
export let massDB = new MassStorage();
export let deathsDB = new UnitDeathsDB();