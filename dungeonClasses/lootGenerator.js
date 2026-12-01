import { Potion } from "./potion.js";
import { Scroll } from "./scroll.js";
import { Gold } from "./gold.js";
import { TreasureChest } from "./treasureChest.js";


import { RandomNumber } from "./utilities.js";

export class LootGenerator {
    constructor(potionDictionary, scrollDictionary) {
        this.potionDictionary = potionDictionary;
        this.scrollDictionary = scrollDictionary;
        this.diceBag = new RandomNumber();
    }

    generateDifficultyLoot(list, rect, difficulty) {
        let maxGold = Math.floor(difficulty/5)+1;
        let maxPotions = difficulty < 6 ? 1 : 2; //Healing gets more important deeper in the dungeon
        let maxScrolls = difficulty < 3 ? 1 : 2;
        let maxChests = difficulty < 2 ? 0 : 1;
        this.generateJitterLoot(list, rect, maxGold, maxPotions, maxScrolls, maxChests, difficulty);
    }

    generateLoot(list, maxGold, maxPotions, maxScrolls, maxChests, difficulty = 0) {
        let goldMultiplier = 1 + Math.floor(difficulty/3); //Deeper gold piles are worth more
        let addGold = this.diceBag.intBetween(0,maxGold); //How many potions 
        let addPotions = this.diceBag.intBetween(0,maxPotions); // How many scrolls 
        let addScrolls = this.diceBag.intBetween(0,maxScrolls); //How many gold pilse 
        let addChests = this.diceBag.intBetween(0,maxChests); //How many Chests to put in this room
        for (let j=0; j<addChests; j++)  { list.push( new TreasureChest(0,0)); }
        for (let j=0; j<addPotions; j++) { list.push( this.potionDictionary.getRandom() ); }
        for (let j=0; j<addScrolls; j++) { list.push( this.scrollDictionary.getRandom() ); }
        for (let j=0; j<addGold; j++)    { list.push( new Gold(0, 0, (this.diceBag.d6()+1) * goldMultiplier)); }
    }

    //Randomly distribute loot around the Center Point
    generateJitterLoot(list, boundingRect, maxGold, maxPotions, maxScrolls, maxChests, difficulty = 0) { //QUEsTION:  Do we want to add minimum values?
        let items = [];
        this.generateLoot(items, maxGold, maxPotions, maxScrolls, maxChests, difficulty);
        items.forEach((item) => {
            let pt = this.diceBag.ptInRect(boundingRect.x, boundingRect.y, boundingRect.width, boundingRect.height);
            item.setLocation(pt.x, pt.y);
            list.push(item);
        })
    }

}