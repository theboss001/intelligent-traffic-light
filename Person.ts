export interface Who {
    lastName: string;
    firstName: string;
    sex: string;
    age: number;
}

export class Person {
    public lastName: string | undefined;
    public firstName!: string | undefined;
    public canTraverse!: boolean;
    public age!: number  | undefined;
    public sex!: string | undefined;

    constructor(whoIs?: Who){
        this.lastName = whoIs?.lastName;
        this.firstName = whoIs?.firstName;
        this.sex = whoIs?.sex;
        this.age = whoIs?.age;
    }
    public set canPersonTraverse(canTraverse: boolean) {
        this.canTraverse = canTraverse;
    }

    set identify(data: Who) {
        Object.assign(this, data);
    }
}
