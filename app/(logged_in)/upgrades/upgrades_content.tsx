'use client'

import { useState, useEffect } from "react"
import { SyncUpgrades } from "./sync_upgrades"
import handleBuyUpgrade from "./handle_purchase"
import { useRouter } from "next/navigation"
import mascot from '@/assets/mascot.png'
import Image from "next/image"

const UpgradeContent = () => {

    const router = useRouter();

    const [upgrades, setUpgrades] = useState<any>(null);

    const fetchUpgrades = async () => {

        const data = await SyncUpgrades();

        console.log("Fetched upgrades:", data);

        setUpgrades(data);

        let auto_clicker = data?.find((upgrade: { name: string; level: number }) => upgrade.name === "Auto-Clicker") ?? 0;
        setAuto_clicker_level(auto_clicker?.level ?? 0);
        setAuto_clicker_time(3 / (auto_clicker_level + 1));

    }

    useEffect(() => {
        fetchUpgrades();
    }, [])
    
    const [auto_clicker_level, setAuto_clicker_level] = useState(0)
    const [auto_clicker_price, setAuto_clicker_price] = useState(auto_clicker_level === 0 ? 20 : (auto_clicker_level * 100) + 20)
    const [auto_clicker_time, setAuto_clicker_time] = useState(0)
    const [multiplier_level, setMultipler_level] = useState(1)
    const [multiplier_price, setMultipler_price] = useState(100)
    const [critical_hit_level, setCritical_hit_level] = useState(1)
    const [critical_hit_price, setCritical_hit_price] = useState(10)
    
    const [pending, setPending] = useState(false)
    
    useEffect(() => {

        setAuto_clicker_price(auto_clicker_level === 0 ? 20 : (auto_clicker_level * 100) + 20);
        setAuto_clicker_time(3 / (auto_clicker_level + 1));

    }, [auto_clicker_level])

    const handlePurchase = (upgradeName: string, upgradeLevel: number, upgradeCost: number) => {

        setPending(true);

        if (upgradeName === "Auto-Clicker") {
            setAuto_clicker_level(upgradeLevel + 1);
            setAuto_clicker_price((auto_clicker_level * 100) + 20);
        } else if (upgradeName === "Multiplier") {
            setMultipler_level(upgradeLevel + 1);
            setMultipler_price(200 + (multiplier_level * 100));
        }

        handleBuyUpgrade(upgradeName, upgradeLevel, upgradeCost).then(() => {
            router.refresh();
            setPending(false);
        });
    }

    return (
        <div className="overflow-y-hidden">

            <div>
                <h1 className="absolute text-[var(--muted-teal)] top-50 right-10 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-60 left-10 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-20 right-20 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-5 left-150 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-10 left-90 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-70 left-120 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-90 right-50 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-75 right-120 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-20 left-30 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-30 right-100 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-90 left-40 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-55 left-80 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-130 right-80 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-120 left-20 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-120 right-20 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-40 right-150 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-120 left-150 text-9xl">^</h1>
                <h1 className="absolute text-[var(--muted-teal)] top-110 left-80 text-9xl">^</h1>
            </div>

            <button onClick={() => router.push('/home')} className='transition-transform duration-200 ease-in-out bg-[var(--twilight-indigo)] hover:scale-[1.1] w-fit text-[var(--eggshell)] fixed right-2 top-2 hover:cursor-pointer font-bold py-2 px-4 rounded m-2'>Back to Home</button>

            <Image src={mascot} loading='eager' className='absolute right-1/6 top-1/20 z-3' alt='Rusty' width={100} height={150} />

            <div className='flex flex-wrap h-[70vh] gap-4 m-2 items-center justify-center'>

                <div className='flex flex-col items-center justify-center bg-[var(--burnt-peach)] w-[30vw] h-[40vh] rounded-lg p-4 m-2'>
                    <h2 className='text-4xl m-2'>Auto-Clicker</h2>
                    <p className='text-[var(--eggshell)] m-2 text-xl'>1 Click per {auto_clicker_time} {auto_clicker_time === 1 ? 'second' : 'seconds'}</p>
                    <div className='flex gap-2 items-center justify-center'>
                        <h1 className='bg-[var(--eggshell)] p-2 rounded-xl text-xl'>${auto_clicker_price}</h1>
                        <button className='text-xl transition-transform duration-200 ease-in-out hover:scale-[1.1] hover:cursor-pointer bg-[var(--twilight-indigo)] hover:scale-[1.1] w-[10vw] text-[var(--eggshell)] font-bold py-2 px-4 rounded m-2' disabled={pending} onClick={() => handlePurchase("Auto-Clicker", auto_clicker_level, 20)}>Buy</button>
                    </div>
                </div>

                <div className='flex flex-col items-center justify-center bg-[var(--burnt-peach)] w-[30vw] h-[40vh] rounded-lg p-4 m-2'>
                    <h2 className='text-4xl m-2'>Multiplier</h2>
                    <p className='text-[var(--eggshell)] m-2 text-xl'>+${multiplier_level + 1} per Click</p>
                    <div className='flex gap-2 items-center justify-center'>
                        <h1 className='bg-[var(--eggshell)] p-2 rounded-xl text-xl'>${multiplier_price}</h1>
                        <button className='text-xl transition-transform duration-200 ease-in-out hover:scale-[1.1] hover:cursor-pointer bg-[var(--twilight-indigo)] hover:scale-[1.1] w-[10vw] text-[var(--eggshell)] font-bold py-2 px-4 rounded m-2' disabled={pending} onClick={() => handlePurchase("Multiplier", multiplier_level, 100)}>Buy</button>
                    </div>
                </div>

                <div className='flex flex-col items-center justify-center bg-[var(--burnt-peach)] w-[30vw] h-[40vh] rounded-lg p-4 m-2'>
                    <h2 className='text-4xl m-2'>Critical Hit</h2>
                    <p className='text-[var(--eggshell)] m-2 text-xl'>Chance to deal double damage</p>
                    <div className='flex gap-2 items-center justify-center'>
                        <h1 className='bg-[var(--eggshell)] p-2 rounded-xl text-xl'>${critical_hit_price}</h1>
                        <button className='text-xl transition-transform duration-200 ease-in-out hover:scale-[1.1] hover:cursor-pointer bg-[var(--twilight-indigo)] hover:scale-[1.1] w-[10vw] text-[var(--eggshell)] font-bold py-2 px-4 rounded m-2' disabled={pending} onClick={() => handlePurchase("Critical Hit", critical_hit_level, 1000)}>Buy</button>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default UpgradeContent