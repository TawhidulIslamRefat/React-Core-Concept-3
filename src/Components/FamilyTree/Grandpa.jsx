import React from 'react';
import Dad from './Dad';
import Uncel from './Uncel';
import Aunt from './Aunt';
import './FamilyTree.css'

const Grandpa = ({asset}) => {
    return (
        <div>
            <h2>Grandpa</h2>
            <section className='flex'>
                <Dad asset={asset}></Dad>
                <Uncel ></Uncel>
                <Aunt asset={asset}></Aunt>
            </section>
        </div>
    );
};

export default Grandpa;