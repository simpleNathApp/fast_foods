import {Image, Text, TouchableOpacity} from 'react-native'
import React from 'react'
import {MenuItem} from "@/type";
import {appwriteConfig} from "@/lib/appwrite";


const MenuCard = ({item: {image_url, name, price}}: { item: MenuItem }) => {
    const imageUrl = `${image_url}?project=${appwriteConfig.projectId}`;
    console.log(imageUrl);

    return (
        <TouchableOpacity>
            <Image source={{uri: imageUrl}} className='absolute -top-10' resizeMode='contain' height={32} width={32}
            />
            <Text>{name}</Text>
        </TouchableOpacity>
    )
}
export default MenuCard
