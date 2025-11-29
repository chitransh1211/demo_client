import React from 'react'

function Error() {
  return (
       <div className="flex items-center gap-4 p-4 relative rounded-md max-w-4xl mx-auto shadow-[0_2px_16px_-3px_rgba(144,144,144,0.4)] bg-white" role="alert">
        <span className="block absolute w-1 rounded-full h-[80%] my-auto top-0 bottom-0 left-2  bg-red-500"></span>
        <div className="flex sm:items-center gap-4 ml-3 max-sm:flex-col">
          <svg xmlns="http://www.w3.org/2000/svg" className="shrink-0 w-6 h-6 fill-red-500" fill-rule="evenodd" viewBox="0 0 2.709 2.709">
            <path d="M1.355.028a1.327 1.327 0 1 1 0 2.654 1.327 1.327 0 0 1 0-2.654zm-.142 1.441V.786a.142.142 0 0 1 .284 0v.683a.142.142 0 0 1-.284 0zm.14.295a.161.161 0 1 1 0 .322.161.161 0 0 1 0-.322z" data-original="#333333" />
          </svg>
          <div>
            <h6 className="text-slate-900 text-base font-medium">Warning! Payment method expired</h6>
            <p className="text-slate-500 text-[13px] mt-1">Update your billing info to avoid service interruption.</p>
          </div>
        </div>
        <svg xmlns="http://www.w3.org/2000/svg" className="shrink-0 w-[14px] h-[14px] ml-auto cursor-pointer fill-gray-400 hover:fill-red-400" viewBox="0 0 320.591 320.591">
          <path d="M30.391 318.583a30.37 30.37 0 0 1-21.56-7.288c-11.774-11.844-11.774-30.973 0-42.817L266.643 10.665c12.246-11.459 31.462-10.822 42.921 1.424 10.362 11.074 10.966 28.095 1.414 39.875L51.647 311.295a30.366 30.366 0 0 1-21.256 7.288z" data-original="#000000" />
          <path d="M287.9 318.583a30.37 30.37 0 0 1-21.257-8.806L8.83 51.963C-2.078 39.225-.595 20.055 12.143 9.146c11.369-9.736 28.136-9.736 39.504 0l259.331 257.813c12.243 11.462 12.876 30.679 1.414 42.922-.456.487-.927.958-1.414 1.414a30.368 30.368 0 0 1-23.078 7.288z" data-original="#000000" />
        </svg>
      </div>
  )
}

export default Error
