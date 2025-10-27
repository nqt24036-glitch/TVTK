
export enum Element {
    Metal = 'Kim',
    Wood = 'Mộc',
    Water = 'Thủy',
    Fire = 'Hỏa',
    Earth = 'Thổ',
}

export interface Skill {
    id: string;
    name: string;
    description: string;
    icon: string; // SVG path or component name
    element: Element;
    cost: number; // MP cost
}

export interface Item {
    id: string;
    name: string;
    description: string;
    icon: string;
}

export interface Quest {
    id: string;
    title: string;
    description: string;
    isCompleted: boolean;
}

export interface CultivationLevel {
    level: number;
    name: string;
    expRequired: number;
    unlocks: string;
}

export interface Player {
    name: string;
    level: number;
    exp: number;
    hp: number;
    maxHp: number;
    mp: number;
    maxMp: number;
    attack: number;
    defense: number;
    speed: number;
    cultivationLevelIndex: number;
    inventory: Item[];
    backstory: string | null;
}

export enum ModalType {
    Cultivation = 'CULTIVATION',
    Inventory = 'INVENTORY',
    Sects = 'SECTS',
    Alchemy = 'ALCHEMY',
}

export interface Enemy {
    name: string;
    hp: number;
    maxHp: number;
    attack: number;
    spriteUrl: string;
}
