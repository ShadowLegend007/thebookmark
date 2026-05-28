import React from 'react'
import MenuButton from './MenuButton';

const MenuMiddle = ({ buttons = [], activeId, onSelect, isCollapsed }) => {

    return (
        <div className='flex flex-col gap-3 py-3'>
            {buttons.map((item) => (
                <MenuButton
                    key={item.id}
                    icon={item.icon}
                    name={item.name}
                    active={activeId === item.id}
                    onClick={() => onSelect && onSelect(item.id, item.navigate)}
                    isCollapsed={isCollapsed}

                />
            ))}
        </div>
    )
}

export default MenuMiddle