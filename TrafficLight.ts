import { Road } from "./Road";
import { Person, Who } from "./Person";


export interface SetConfig {
    duration: number;
    transition: number;
    greenduration: number;
}

export const enum TraficLigthStates {
    RED = "RED",
    YELLOW = "YELLOW",
    GREEN = "GREEN"
} 



export type TraficLigthStatesType = TraficLigthStates;

export class TraficLight {
    public states!: TraficLigthStatesType;
    private road: Road = new Road();
    public persons: Person[] = [];
    public whoIs!: Who;
    constructor() {}

    set identify(data: Who) {
        this.persons.push(new Person(data));
    }
    public changeState(config: SetConfig): void {
        const transition = config.transition;
        let remainDuration = config.duration;
        let greenDuration = config.greenduration;

            const interval = setInterval(()=>{
                if (remainDuration > 0 && remainDuration > transition) {
                    this.states = TraficLigthStates.RED;
                    this.road.traversable = false;
                    this.persons.forEach(person => person.canPersonTraverse = false);
                    console.log(this.states, this.road, this.persons.length);
                } else if (remainDuration <= transition && remainDuration > 0) {
                    this.states = TraficLigthStates.YELLOW;
                    this.road.traversable = false;
                    this.persons.forEach(person => person.canPersonTraverse = false);
                    console.log(this.states, this.road, this.persons.length);
                } else {
                    if(greenDuration > 0) {
                        this.states = TraficLigthStates.GREEN;
                        this.road.traversable = true;
                        this.persons.forEach(person => person.canPersonTraverse = true);
                        console.log(this.states, this.road, this.persons.length)
                    } else  {
                        clearInterval(interval);
                        this.changeState(config);
                    }
                    greenDuration -= 1000;
                } 

                remainDuration -= 1000;
            }, 1000);
    }
    public set setConfig(config: SetConfig) {
        this.changeState(config)
    }
}