
import React, { useState, useCallback } from 'react';
import { PLAYER_STARTING_STATS, CULTIVATION_LEVELS, QUESTS, SKILLS } from './constants';
import { generateBackstory } from './services/geminiService';
import type { Player, ModalType, Quest, Enemy } from './types';
import Icon from './components/Icon';
import Modal from './components/Modal';
import CultivationModal from './components/CultivationModal';
import InventoryModal from './components/InventoryModal';
import BattleScreen from './components/BattleScreen';

const Panel: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className }) => (
    <div className={`bg-gray-900/50 border border-gray-700/50 rounded-lg shadow-lg backdrop-blur-sm ${className}`}>
        <h2 className="text-sm font-bold text-yellow-300 bg-black/20 px-4 py-2 border-b border-gray-700/50 rounded-t-lg">
            {title}
        </h2>
        <div className="p-4">{children}</div>
    </div>
);

const ProgressBar: React.FC<{ value: number; maxValue: number; color: string; label: string }> = ({ value, maxValue, color, label }) => (
    <div>
        <div className="flex justify-between text-xs mb-1">
            <span className="font-bold text-gray-300">{label}</span>
            <span className="text-gray-400">{value} / {maxValue}</span>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-2.5">
            <div className={`${color} h-2.5 rounded-full`} style={{ width: `${(value / maxValue) * 100}%` }}></div>
        </div>
    </div>
);


export default function App() {
    const [player, setPlayer] = useState<Player>(PLAYER_STARTING_STATS);
    const [quests, setQuests] = useState<Quest[]>(QUESTS);
    const [activeModal, setActiveModal] = useState<ModalType | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [inBattle, setInBattle] = useState(false);

    const currentCultivationLevel = CULTIVATION_LEVELS[player.cultivationLevelIndex];
    const nextCultivationLevel = CULTIVATION_LEVELS[player.cultivationLevelIndex + 1];

    const handleGenerateBackstory = useCallback(async () => {
        setIsGenerating(true);
        const story = await generateBackstory(player.name);
        setPlayer(p => ({ ...p, backstory: story }));
        setIsGenerating(false);
    }, [player.name]);

    const handleBattleEnd = (win: boolean) => {
        setInBattle(false);
        if (win) {
            const expGained = 50;
            const newExp = player.exp + expGained;
            if (nextCultivationLevel && newExp >= nextCultivationLevel.expRequired) {
                 setPlayer(p => ({ 
                     ...p, 
                     exp: newExp, 
                     level: nextCultivationLevel.level,
                     cultivationLevelIndex: p.cultivationLevelIndex + 1 
                    }));
            } else {
                 setPlayer(p => ({ ...p, exp: newExp }));
            }
        } else {
             setPlayer(p => ({ ...p, hp: Math.floor(p.maxHp * 0.5) })); // Penalty for losing
        }
    };
    
    const DUMMY_ENEMY: Enemy = { name: 'Dã Lang', hp: 80, maxHp: 80, attack: 12, spriteUrl: 'https://picsum.photos/seed/wolf/200' };

    const renderModalContent = () => {
        switch (activeModal) {
            case 'CULTIVATION':
                return <CultivationModal player={player} />;
            case 'INVENTORY':
                return <InventoryModal player={player} />;
            // Add other modals here
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-cover bg-center bg-fixed p-4 md:p-6 lg:p-8" style={{backgroundImage: "url('https://picsum.photos/seed/fantasy/1920/1080')"}}>
            
            {inBattle && <BattleScreen player={player} enemy={DUMMY_ENEMY} onBattleEnd={handleBattleEnd}/>}
            
            <div className="grid grid-cols-12 grid-rows-6 gap-4 h-[calc(100vh-2rem)] md:h-[calc(100vh-3rem)] lg:h-[calc(100vh-4rem)]">
                {/* Character & Backstory Panel */}
                <div className="col-span-12 md:col-span-3 row-span-2">
                    <Panel title="Nhân Vật">
                        <div className="space-y-3">
                            <div className="flex items-center gap-4">
                               <img src={`https://picsum.photos/seed/${player.name}/80`} alt="Avatar" className="w-20 h-20 rounded-full border-2 border-cyan-400" />
                                <div>
                                    <h3 className="text-xl font-bold text-white">{player.name}</h3>
                                    <p className="text-sm text-cyan-300">{currentCultivationLevel.name} - Cấp {player.level}</p>
                                </div>
                            </div>
                            <ProgressBar value={player.hp} maxValue={player.maxHp} color="bg-green-500" label="HP" />
                            <ProgressBar value={player.mp} maxValue={player.maxMp} color="bg-blue-500" label="MP" />
                            {nextCultivationLevel && <ProgressBar value={player.exp} maxValue={nextCultivationLevel.expRequired} color="bg-yellow-500" label="EXP" />}

                            <div className="pt-2">
                                <h4 className="text-xs font-bold text-gray-400 mb-1">Cốt truyện</h4>
                                <p className="text-xs text-gray-300 italic h-12 overflow-y-auto pr-2">
                                    {isGenerating ? "Đang sáng tạo..." : player.backstory || "Chưa có cốt truyện."}
                                </p>
                                <button onClick={handleGenerateBackstory} disabled={isGenerating} className="text-xs text-cyan-300 hover:text-cyan-100 disabled:opacity-50 mt-1">
                                    {isGenerating ? "..." : "[AI Tạo Cốt Truyện]"}
                                </button>
                            </div>
                        </div>
                    </Panel>
                </div>

                {/* Quest Log */}
                <div className="col-span-12 md:col-span-3 row-span-4 md:row-start-3">
                     <Panel title="Nhiệm Vụ">
                        <ul className="space-y-3">
                            {quests.map(q => (
                                <li key={q.id} className="text-sm">
                                    <p className="font-semibold text-gray-200">{q.title}</p>
                                    <p className="text-xs text-gray-400">{q.description}</p>
                                </li>
                            ))}
                        </ul>
                     </Panel>
                </div>

                {/* Main Content Area (Game World/Map) */}
                <div className="col-span-12 md:col-span-6 row-span-4 md:row-span-6 flex items-center justify-center bg-black/30 rounded-lg border border-gray-700/50">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold drop-shadow-lg">Tiên Vực Truyền Kỳ</h1>
                        <p className="text-gray-300 mt-2">Khu vực trung tâm - Bản đồ & NPC</p>
                        <button onClick={() => setInBattle(true)} className="mt-4 px-6 py-3 bg-red-700 hover:bg-red-600 border border-red-500 rounded-lg font-bold text-white shadow-lg transition-all">
                            Khiêu chiến Dã Lang
                        </button>
                    </div>
                </div>

                {/* Minimap & Quick Actions */}
                 <div className="col-span-12 md:col-span-3 row-span-2">
                    <Panel title="Hoạt Động">
                        <div className="flex items-center justify-center h-full">
                            <p className="text-gray-500">Minimap & Hoạt động nhanh</p>
                        </div>
                    </Panel>
                </div>

                {/* Bottom Action Bar */}
                <div className="col-span-12 md:col-span-6 row-span-2 md:row-start-5">
                    <Panel title="Kỹ Năng & Lối Tắt">
                        <div className="flex justify-around items-center h-full">
                            {SKILLS.map(skill => (
                                <button key={skill.id} title={skill.name} className="w-16 h-16 bg-gray-800 border-2 border-gray-600 rounded-lg flex items-center justify-center hover:border-cyan-400 transition-colors group">
                                    <Icon name={skill.icon} className="w-8 h-8 text-gray-400 group-hover:text-cyan-300" />
                                </button>
                            ))}
                            <div className="w-px h-12 bg-gray-700"></div>
                             <button onClick={() => setActiveModal('CULTIVATION' as ModalType)} title="Tu Luyện" className="w-16 h-16 bg-gray-800 border-2 border-gray-600 rounded-lg flex items-center justify-center hover:border-yellow-400 transition-colors group">
                                <Icon name="gem" className="w-8 h-8 text-gray-400 group-hover:text-yellow-300" />
                            </button>
                            <button onClick={() => setActiveModal('INVENTORY' as ModalType)} title="Túi Đồ" className="w-16 h-16 bg-gray-800 border-2 border-gray-600 rounded-lg flex items-center justify-center hover:border-yellow-400 transition-colors group">
                                <Icon name="bag" className="w-8 h-8 text-gray-400 group-hover:text-yellow-300" />
                            </button>
                            <button onClick={() => setActiveModal('SECTS' as ModalType)} title="Môn Phái" className="w-16 h-16 bg-gray-800 border-2 border-gray-600 rounded-lg flex items-center justify-center hover:border-yellow-400 transition-colors group">
                                <Icon name="users" className="w-8 h-8 text-gray-400 group-hover:text-yellow-300" />
                            </button>
                        </div>
                    </Panel>
                </div>
            </div>

            <Modal
                title={activeModal === 'CULTIVATION' ? "Tu Luyện" : activeModal === 'INVENTORY' ? "Túi Đồ" : "Môn Phái"}
                isOpen={activeModal !== null}
                onClose={() => setActiveModal(null)}
            >
                {renderModalContent()}
            </Modal>
        </div>
    );
}
