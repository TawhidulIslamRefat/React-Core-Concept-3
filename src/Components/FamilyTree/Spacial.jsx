import React, { useContext } from 'react';
import { AssetContext } from './FamilyTree';

const Spacial = ({asset}) => {
    const newAsset = useContext(AssetContext);
    return (
        <div>
            <h3>Spacial</h3>
            <p> Asset : {asset}</p>
            <p> Asset : {newAsset}</p>
        </div>
    );
};

export default Spacial;