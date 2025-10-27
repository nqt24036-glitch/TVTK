
import React from 'react';
import type { Player } from '../types';
import Icon from './Icon';

interface InventoryModalProps {
    player: Player;
}

const InventoryModal: React.FC<InventoryModalProps> = ({ player }) => {
    return (
        <div>
            {player.inventory.length === 0 ? (
                <p className="text-center text-gray-400">Túi đồ trống.</p>
            ) : (
                <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {player.inventory.map(item => (
                        <li key={item.id} className="bg-gray-800/50 border border-gray-700 rounded-lg p-3 flex flex-col items-center text-center space-y-2 hover:bg-gray-700/50 hover:border-cyan-500/50 transition-all">
                            <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center border-2 border-cyan-600/50">
                                <Icon name={item.icon} className="w-7 h-7 text-cyan-300" />
                            </div>
                            <h4 className="font-semibold text-white text-sm">{item.name}</h4>
                            <p className="text-xs text-gray-400">{item.description}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default InventoryModal;
