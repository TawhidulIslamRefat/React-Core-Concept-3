import React from 'react';
import Spacial from './Spacial';

const Myself = ({asset}) => {
    return (
        <div>
            <h3>My Self</h3>
            <section>
                <Spacial asset={asset}></Spacial>
            </section>
        </div>
    );
};

export default Myself;