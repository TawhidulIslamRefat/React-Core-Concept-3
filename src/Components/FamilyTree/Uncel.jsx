import React from 'react';
import Cousin from './Cousin';

const Uncel = () => {
    return (
        <div>
            <h2>Uncel</h2>
            <section className='flex'>
                <Cousin name='Boom bah'></Cousin>
                <Cousin name='Jam bah'></Cousin>
            </section>
        </div>
    );
};

export default Uncel;