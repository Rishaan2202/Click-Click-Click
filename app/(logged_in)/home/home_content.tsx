'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { syncMoney } from '../../../actions/sync_money'
import { getUserInfo } from '@/actions/get_user_info'
import { setMilestone } from '@/actions/set_milestone'
import ClickAnimation from './click_animation'
import Image from 'next/image'
import mascot from '@/assets/mascot.png'

type ClickAnimationProps = {
    x: number;
    y: number;
}

const Home_Content = () => {

    let [score, setScore] = useState(0)
    const [upgrades, setUpgrades] = useState([] as any)
    const [menuOpen_1, setMenuOpen_1] = useState(false)
    const [menuOpen_2, setMenuOpen_2] = useState(false)

    const [is_clicked, setIs_clicked] = useState(false)

    const [critical_hit, setCritical_hit] = useState(false)

    const [multiplier, setMultiplier] = useState(1)

    const auto_clicker_level = upgrades.find((upgrade: { name: string; level: number }) => upgrade.name === "Auto-Clicker")?.level || 0;
    const multiplier_level = upgrades.find((upgrade: { name: string; level: number }) => upgrade.name === "Multiplier")?.level || 0;
    const critical_hit_level = upgrades.find((upgrade: { name: string; level: number }) => upgrade.name === "Critical Hit")?.level || 0;

    const [click_animation_props, setClick_animation_props] = useState<ClickAnimationProps | null>(null)

    const [clicks_reached, setClicks_reached] = useState(0)
    const [target, setTarget] = useState(50)
    const [current_target, setCurrent_target] = useState(50)
    const [bonus, setBonus] = useState(20)

    const router = useRouter()

    useEffect(() => {

        const bg_sound = new Audio('/sounds/background.mp3');
        bg_sound.volume = 0.5;
        bg_sound.loop = true;
        bg_sound.autoplay = true;
        bg_sound.play();

    }, [])


    useEffect(() => {

        if (auto_clicker_level <= 0) {
            return;
        }

        console.log(`Auto-Clicker Level: ${auto_clicker_level}, Interval: ${3000 / auto_clicker_level}ms`);

        const timer: NodeJS.Timeout = setInterval(() => {
            setScore(prevScore => prevScore + 1);
        }, (3000 / auto_clicker_level));


        return () => clearInterval(timer);

    }, [auto_clicker_level])

    useEffect(() => {

        if (score >= 100000) {
            setMilestone("100000 Clicks", "100000 Clicks!?! UNBELIEVABLE!");
        } else if (score >= 10000) {
            setMilestone("10000 Clicks", "10000 Clicks! You're unstoppable!");
        } else if (score >= 5000) {
            setMilestone("5000 Clicks", "Legendary 5k clicks!");
        } else if (score >= 1000) {
            setMilestone("1000 Clicks", "You're on fire with 1000 clicks!");
        } else if (score >= 500) {
            setMilestone("500 Clicks", "500 Clicks, it's getting intense!");
        } else if (score >= 100) {
            setMilestone("100 Clicks", "You have clicked 100 times!");
        } else if (score >= 1) {
            setMilestone("First Click", "You made your first ever click!");
        }

    }, [score])


    useEffect(() => {

        if (multiplier_level <= 0) {
            return;
        }

        setMultiplier(multiplier_level + 1);

    }, [multiplier_level])

    useEffect(() => {

        const getData = async () => {

            const db_info = await getUserInfo();

            if (!db_info || db_info === null) {
                router.push('/error')
                return
            }

            setScore(db_info.data.money)
            setUpgrades(db_info.data.upgrades)
        }

        getData();

    }, [])

    const handleRouter = (path: string) => {
        syncMoney(score)
        router.push(path)
    }

    const handleAppear_1 = () => {
        setMenuOpen_1(!menuOpen_1)
    }

    const handleAppear_2 = () => {
        setMenuOpen_2(!menuOpen_2)
    }

    return (
        <div className='overflow-y-hidden'>
            <div>
                <button className='hover:scale-[1.1] transition-transform duration-200 ease-in-out hover:cursor-pointer z-2 w-[7vw] absolute bottom-0 right-0 p-2 m-4 bg-[var(--muted-teal)] rounded-xl' onClick={() => syncMoney(score)}>Save</button>
            </div>
            <Image src={mascot} loading='eager' className='absolute right-2 top-2 z-3' alt='Rusty' width={80} height={120} />
            <div className="flex flex-col gap-1 max-sm:text-xs">

                <div onClick={handleAppear_1} className={`animate-sidebar-slide w-[20vw] z-2 max-sm:w-[30vw] hover:translate-x-[11vw] transition-transform duration-300 ease-in-out ${menuOpen_1 ? `max-sm:translate-x-[50vw]` : ``}`}>
                    <div className="relative right-[14vw] max-sm:right-[15vw] flex flex-col items-center justify-center gap-4 bg-[var(--muted-teal)] w-[16vw] h-[53vh] rounded-r-xl">
                        <div className="bg-[var(--muted-teal)] max-sm:w-[5vw] max-sm:left-[10vw] w-[3vw] h-[13vh] rounded-r-xl relative left-[9vw] flex flex-col items-center justify-center gap-4">
                            <h1 className="text-xl">➜</h1>
                        </div>
                    </div>
                    <div className="relative -mt-[53vh] overflow-y-hidden max-sm:right-[12vw] flex flex-col right-[14vw] items-center justify-center gap-4 bg-[var(--muted-teal)] max-sm:w-[52vw] max-sm:right-[50vw] w-[16vw] h-[53vh] rounded-r-xl">
                        <div className='gap-3 flex flex-col items-center justify-center'>
                            <button onClick={() => handleRouter('/upgrades')} className='transition-transform duration-200 ease-in-out text-center text-[var(--eggshell)] hover:cursor-pointer hover:scale-[1.1] bg-[var(--twilight-indigo)] rounded-xl w-[10vw] max-sm:w-[35vw] relative left-[1vw] h-[7vh] flex flex-col align-center justify-center'>Upgrades</button>
                            <button onClick={() => handleRouter('/feedback')} className='transition-transform duration-200 ease-in-out text-center text-[var(--eggshell)] hover:cursor-pointer hover:scale-[1.1] bg-[var(--twilight-indigo)] rounded-xl w-[10vw] max-sm:w-[35vw] relative left-[1vw] h-[7vh] flex flex-col align-center justify-center'>Feedback</button>
                            <button onClick={() => handleRouter('/leaderboard')} className='transition-transform duration-200 ease-in-out text-center text-[var(--eggshell)] hover:cursor-pointer hover:scale-[1.1] bg-[var(--twilight-indigo)] rounded-xl w-[10vw] max-sm:w-[35vw] relative left-[1vw] h-[7vh] flex flex-col align-center justify-center'>Leaderboard</button>
                            <button onClick={() => handleRouter('/milestones')} className='transition-transform duration-200 ease-in-out text-center text-[var(--eggshell)] hover:cursor-pointer hover:scale-[1.1] bg-[var(--twilight-indigo)] rounded-xl w-[10vw] max-sm:w-[35vw] relative left-[1vw] h-[7vh] flex flex-col align-center justify-center'>Milestones</button>
                            <button onClick={() => handleRouter('/stats')} className='transition-transform duration-200 ease-in-out text-center text-[var(--eggshell)] hover:cursor-pointer hover:scale-[1.1] bg-[var(--twilight-indigo)] rounded-xl w-[10vw] max-sm:w-[35vw] relative left-[1vw] h-[7vh] flex flex-col align-center justify-center'>Stats</button>
                        </div>
                    </div>
                </div>


                <div onClick={handleAppear_2} className={`${menuOpen_2 ? `max-sm:translate-x-[50vw]` : ``} animate-sidebar-slide z-2 max-sm:right-[58vw] max-sm:w-[60vw] max-sm:right-[16vw] relative right-[14vw] mt-1 hover:translate-x-[11vw] transition-transform duration-300 ease-in-out flex flex-col items-center justify-center gap-4 bg-[var(--muted-teal)] w-[16vw] h-[28vh] rounded-r-xl`}>

                    <div className="bg-[var(--muted-teal)] w-[3vw] h-[13vh] -mb-[6vh] rounded-r-xl relative left-[9vw] flex flex-col items-center justify-center gap-4">
                        <h1 className="text-xl">➜</h1>
                    </div>

                    <div className='gap-3 -mt-15 flex flex-col items-center justify-center'>
                        <button onClick={() => handleRouter('/me')} className='text-center text-[var(--eggshell)] hover:cursor-pointer hover:scale-[1.1] transition-transform duration-200 ease-in-out bg-[var(--twilight-indigo)] rounded-xl w-[10vw] max-sm:w-[35vw] relative left-[1vw] h-[9vh] flex flex-col align-center justify-center'>Details</button>
                        <button onClick={() => router.push('https://github.com/rishaan2202/click-click-click')} className='text-center text-[var(--eggshell)] hover:cursor-pointer hover:scale-[1.1] transition-transform duration-200 ease-in-out bg-[var(--twilight-indigo)] rounded-xl w-[10vw] max-sm:w-[35vw] relative left-[1vw] h-[9vh] flex flex-col align-center justify-center'>Github</button>
                    </div>

                </div>

            </div>

            <div className='flex flex-col'>

                <div className={`left-2/3 -translate-x-1/5 z-1 transition-transform duration-300 ease-in-out flex flex-col items-center justify-center absolute top-0 bg-[var(--twilight-indigo)] w-[20vw] h-[12vh] max-sm:h-[7vh] rounded-b-xl`}>
                    <div className="text-[var(--eggshell)] flex flex-col items-center justify-center gap-4">
                        <h1 className="text-2xl max-sm:text-xs">Money: ${score}</h1>
                    </div>
                </div>

                <div className='bg-[var(--muted-teal)] z-2 p-3 rounded-b-xl mx-2 absolute left-1/3 top-0 flex justify-center items-center flex-col'>
                    <div className='flex gap-2 justify-center items-center'>
                        <h1>${bonus}</h1>
                        <progress value={clicks_reached} max={target} className='w-[20vw] h-[1vh] top-0 left-0' />
                    </div>
                    <h2>{current_target} more to get bonus!</h2>
                </div>

            </div>

            <div className='fixed inset-0 w-screen h-screen overflow-y-hidden'>
                <button onClick={(e) => {

                    const click_sound = new Audio('/sounds/click.mp3')
                    click_sound.volume = 0.5;
                    click_sound.play().catch(() => { })

                    if (e.isTrusted === false) {
                        console.log("Fake click detected");
                        return;
                    }

                    if (Math.random() < (critical_hit_level * 0.05)) {
                        setScore(prevScore => prevScore + (multiplier * critical_hit_level));
                        setCritical_hit(true);
                        console.log("Critical Hit! You dealt double damage!");
                    } else {
                        setScore(prevScore => prevScore + multiplier);
                        setCritical_hit(false);
                    }

                    e.preventDefault();
                    setIs_clicked(true);

                    const next_clicks = clicks_reached + 1;

                    setClicks_reached(next_clicks);

                    setCurrent_target(prevTarget => prevTarget - 1);

                    if (target == clicks_reached + 1) {

                        const next_target = target * 5;

                        setTarget(next_target);
                        setCurrent_target(next_target);
                        setBonus(prevBonus => prevBonus * 3)
                        setScore(prevScore => prevScore + bonus);
                    }

                    setClick_animation_props({
                        x: e.clientX,
                        y: e.clientY
                    });

                    setTimeout(() => {
                        setIs_clicked(false);
                    }, 200);
                }} className={`${is_clicked ? 'animate-shake' : ''} text-3xl font-bold absolute border-4 border-dashed border-[var(--burnt-peach)] w-[80vw] right-0 h-[90vh] top-[5vh] right-[3vw] rounded-xl flex flex-col items-center justify-center gap-4`}>
                    <h1>Click Here</h1>
                </button>
            </div>

            <ClickAnimation x={click_animation_props?.x || 0} y={click_animation_props?.y || 0} multiplier_level={multiplier_level} is_critical_hit={critical_hit} />
        </div>
    )
}

export default Home_Content