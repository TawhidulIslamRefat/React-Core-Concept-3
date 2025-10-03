import React from 'react';
import Spacial from './Spacial';
import Friend from './Friend';

const Cousin = ({name,asset}) => {
    return (
        <div>
            <h3>{name}</h3>
            {
                name === 'Jum bah' && <Spacial asset={asset}></Spacial>
            }
            {
                name === 'Jam bah' && <Friend></Friend>
            }
        </div>
    );
};

export default Cousin;