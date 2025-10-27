
import React, { useState } from 'react';
import type { Player, Enemy } from '../types';
import { SKILLS } from '../constants';
import Icon from './Icon';

interface BattleScreenProps {
    player: Player;
    enemy: Enemy;
    onBattleEnd: (win: boolean) => void;
}

const ProgressBar: React.FC<{ value: number; maxValue: number; color: string }> = ({ value, maxValue, color }) => (
    <div className="w-full bg-gray-700 rounded-full h-4">
        <div className={`${color} h-4 rounded-full transition-all duration-300`} style={{ width: `${(value / maxValue) * 100}%` }}></div>
    </div>
);

const BattleScreen: React.FC<BattleScreenProps> = ({ player, enemy: initialEnemy, onBattleEnd }) => {
    const [enemy, setEnemy] = useState(initialEnemy);
    const [playerHp, setPlayerHp] = useState(player.hp);
    const [message, setMessage] = useState('Trận đấu bắt đầu!');

    const handlePlayerAttack = () => {
        const damage = Math.max(1, player.attack - 5); // Simple damage formula
        const newEnemyHp = Math.max(0, enemy.hp - damage);
        setEnemy({ ...enemy, hp: newEnemyHp });
        setMessage(`Bạn gây ${damage} sát thương!`);

        if (newEnemyHp <= 0) {
            setMessage('Bạn đã chiến thắng!');
            setTimeout(() => onBattleEnd(true), 1500);
            return;
        }

        setTimeout(handleEnemyTurn, 1000);
    };
    
    const handleEnemyTurn = () => {
        const damage = Math.max(1, enemy.attack - player.defense);
        const newPlayerHp = Math.max(0, playerHp - damage);
        setPlayerHp(newPlayerHp);
        setMessage(`${enemy.name} gây ${damage} sát thương!`);

        if (newPlayerHp <= 0) {
            setMessage('Bạn đã bị đánh bại!');
            setTimeout(() => onBattleEnd(false), 1500);
        }
    };


    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 flex flex-col items-center justify-center p-4 text-white">
            <div className="w-full max-w-4xl space-y-8">
                {/* Enemy Info */}
                <div className="flex flex-col items-center">
                    <img src={enemy.spriteUrl} alt={enemy.name} className="h-48 w-48 object-contain drop-shadow-[0_5px_15px_rgba(255,0,0,0.4)]" />
                    <div className="w-full max-w-sm mt-4 p-4 bg-gray-900/50 border border-red-500/30 rounded-lg">
                        <h3 className="text-xl font-bold text-center text-red-400">{enemy.name}</h3>
                        <div className="flex items-center gap-2 mt-2">
                             <span className="text-sm font-bold text-red-300">HP</span>
                            <ProgressBar value={enemy.hp} maxValue={enemy.maxHp} color="bg-red-500" />
                        </div>
                        <p className="text-center mt-1 text-sm">{enemy.hp} / {enemy.maxHp}</p>
                    </div>
                </div>

                {/* Player Info */}
                 <div className="flex flex-col items-center">
                     <div className="w-full max-w-sm p-4 bg-gray-900/50 border border-cyan-500/30 rounded-lg">
                        <h3 className="text-xl font-bold text-center text-cyan-300">{player.name}</h3>
                        <div className="flex items-center gap-2 mt-2">
                             <span className="text-sm font-bold text-green-300">HP</span>
                            <ProgressBar value={playerHp} maxValue={player.maxHp} color="bg-green-500" />
                        </div>
                         <p className="text-center mt-1 text-sm">{playerHp} / {player.maxHp}</p>
                    </div>
                </div>

                 {/* Battle Log */}
                <div className="text-center text-yellow-300 font-semibold h-6">{message}</div>

                {/* Action Bar */}
                <div className="bg-gray-900/70 border border-gray-700 p-4 rounded-lg flex justify-center gap-2 flex-wrap">
                    <button onClick={handlePlayerAttack} className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded-md font-bold transition-colors">Tấn công</button>
                    {SKILLS.map(skill => (
                        <button key={skill.id} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-md font-bold transition-colors flex items-center gap-2">
                           <Icon name={skill.icon} className="h-5 w-5"/> {skill.name}
                        </button>
                    ))}
                     <button className="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-md font-bold transition-colors">Vật phẩm</button>
                     <button className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-md font-bold transition-colors">Phòng thủ</button>
                </div>
            </div>
        </div>
    );
};

export default BattleScreen;
