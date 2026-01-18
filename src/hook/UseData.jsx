

import { useEffect, useState } from 'react'
import {menuItems} from '../data/menuData'



export function useData(){

    const[data, setData] = useState(undefined)
    const[loading, setLoading] = useState(false)
    console.log('useData')

    useEffect(() => {

        const offSet = setTimeout(()=>{

            console.log(menuItems)
            setData(menuItems)
            setLoading(true)

        },1000)
        return () =>{
            clearTimeout(offSet)
        }

    },[])

    return {data, loading}

}