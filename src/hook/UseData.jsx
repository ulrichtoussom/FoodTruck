

import { useEffect, useState } from 'react'
import {menuItems} from '../data/menuData'



export function useData(){

    const[data, setData] = useState(undefined)
    const[loading, setLoading] = useState(false)

    useEffect(() => {

        const offSet = setTimeout(()=>{

            setData(menuItems)
            setLoading(true)

        },1000)
        return () =>{
            clearTimeout(offSet)
        }

    },[])

    return {data, loading}

}