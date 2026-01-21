import React from 'react'
import { useState } from 'react'

const App = () => {

    const [inputText, setInputText] = useState("")

    const ClearBtn = () => {
        setInputText("")
    }

    return (
        <div className='flex flex-col gap-3 justify-center items-center p-3 border border-gray-500 rounded-lg text-black w-2xl h-[40vh] m-auto'>
            <div>
                <input value={inputText} onChange={e => setInputText(e.target.value)} type="text" maxLength={20} className='p-2 w-sm border border-gray-500 rounded-sm' />
            </div>

            {inputText && <div className='text-lg border border-gray-400 bg-slate-200 text-center rounded-sm p-2'>
                {inputText}
            </div>}

            {inputText && <button onClick={ClearBtn} className='text-lg bg-slate-600 rounded-sm p-1'>Clear</button>}


        </div>
    )
}

export default App