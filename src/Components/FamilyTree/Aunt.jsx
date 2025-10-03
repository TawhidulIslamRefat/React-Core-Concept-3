import React, { use } from 'react';
import Cousin from './Cousin';
import { MoneyContext } from './FamilyTree';

const Aunt = ({asset}) => {
    const [money,setMoney] =use(MoneyContext);
    const handleMoney = () =>{
        setMoney(money + 2000)
    }
    return (
        <div>
            <h2>Aunt</h2>
            <section className='flex'>
                <Cousin asset={asset} name='Jum bah'></Cousin>
                <Cousin name='Tum bah'></Cousin>
                <button onClick={handleMoney}>Add 2000 taka</button>
            </section>
        </div>
    );
};

export default Aunt;