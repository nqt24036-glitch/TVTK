
import { Skill, CultivationLevel, Quest, Player, Element, Item } from './types';

export const PLAYER_STARTING_STATS: Player = {
    name: "Đạo Hữu",
    level: 1,
    exp: 0,
    hp: 100,
    maxHp: 100,
    mp: 50,
    maxMp: 50,
    attack: 10,
    defense: 5,
    speed: 7,
    cultivationLevelIndex: 0,
    inventory: [
        { id: 'item1', name: 'Hồi Linh Đan', description: 'Phục hồi 20 MP.', icon: 'potion' },
        { id: 'item2', name: 'Thảo Dược', description: 'Phục hồi 30 HP.', icon: 'leaf' },
    ],
    backstory: null,
};

export const CULTIVATION_LEVELS: CultivationLevel[] = [
    { level: 1, name: "Luyện Khí", expRequired: 100, unlocks: "Mở skill cơ bản" },
    { level: 11, name: "Trúc Cơ", expRequired: 1000, unlocks: "Học bí pháp" },
    { level: 21, name: "Kim Đan", expRequired: 5000, unlocks: "Luyện đan, pháp bảo" },
    { level: 41, name: "Nguyên Anh", expRequired: 25000, unlocks: "Kỹ năng Hóa thân" },
    { level: 61, name: "Hóa Thần", expRequired: 100000, unlocks: "Mở PvP, Thần thú" },
    { level: 81, name: "Đại Thừa", expRequired: Infinity, unlocks: "Danh hiệu đặc biệt" },
];

export const SKILLS: Skill[] = [
    { id: 'skill1', name: 'Hỏa Cầu', description: 'Tấn công kẻ địch bằng lửa.', icon: 'fire', element: Element.Fire, cost: 10 },
    { id: 'skill2', name: 'Thủy Thuẫn', description: 'Tăng phòng thủ cho bản thân.', icon: 'water', element: Element.Water, cost: 15 },
    { id: 'skill3', name: 'Mộc Giáp', description: 'Hồi phục HP theo thời gian.', icon: 'leaf', element: Element.Wood, cost: 20 },
    { id: 'skill4', name: 'Kim Thương', description: 'Tấn công xuyên giáp.', icon: 'metal', element: Element.Metal, cost: 12 },
];

export const QUESTS: Quest[] = [
    { id: 'quest1', title: 'Bước đầu tu tiên', description: 'Đánh bại 3 con Dã Lang tại bìa rừng.', isCompleted: false },
    { id: 'quest2', title: 'Thu thập linh thảo', description: 'Tìm 5 cây Linh Chi Thảo trong sơn cốc.', isCompleted: false },
];
