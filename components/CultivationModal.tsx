
import React from 'react';
import { CULTIVATION_LEVELS } from '../constants';
import type { Player } from '../types';

interface CultivationModalProps {
    player: Player;
}

const CultivationModal: React.FC<CultivationModalProps> = ({ player }) => {
    return (
        <div className="space-y-6 text-gray-300">
            <div>
                <h3 className="text-lg font-bold text-yellow-300">Cảnh Giới Hiện Tại</h3>
                <p className="text-2xl text-white">{CULTIVATION_LEVELS[player.cultivationLevelIndex].name}</p>
            </div>
            
            <div>
                <h3 className="text-lg font-bold text-yellow-300">Lộ Trình Tu Luyện</h3>
                <ul className="mt-2 space-y-3">
                    {CULTIVATION_LEVELS.map((level, index) => (
                        <li 
                            key={level.level} 
                            className={`p-3 rounded-lg border ${
                                index === player.cultivationLevelIndex
                                    ? 'bg-cyan-900/50 border-cyan-500 shadow-lg shadow-cyan-500/20'
                                    : 'bg-gray-800/50 border-gray-700'
                            }`}
                        >
                            <div className="flex justify-between items-center">
                                <span className={`font-semibold ${index <= player.cultivationLevelIndex ? 'text-cyan-300' : 'text-gray-400'}`}>
                                    {level.name} (Cấp {level.level}+)
                                </span>
                                {index === player.cultivationLevelIndex && <span className="text-xs font-bold text-yellow-300 bg-yellow-900/50 px-2 py-1 rounded">HIỆN TẠI</span>}
                                {index < player.cultivationLevelIndex && <span className="text-xs font-bold text-green-300">ĐÃ ĐẠT</span>}
                            </div>
                            <p className="text-sm text-gray-400 mt-1">Mở khóa: {level.unlocks}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default CultivationModal;
