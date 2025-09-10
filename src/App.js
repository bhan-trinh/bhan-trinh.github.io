import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="bg-bg-nang bg-cover p-10">
      <div className='flex justify-center items-center gap-5'>
        <div className="w-10 h-0.5 bg-white"/>
        <div className="text-white">about</div>
        <div className="text-white">projects</div>
        <div className="text-white">writings</div>
        <div className="w-10 h-0.5 bg-white"/>
      </div>

      <div className='px-10 py-[200px] flex flex-col gap-2'>
        <div className='text-amber-800 text-5xl'>hello, i'm han!</div>
        <div className='text-amber-800 text-3xl'>cs@drexel</div>
        <div className="bg-amber-800 h-0.5 w-[300px]"></div>
      </div>
    </div>
  );
}

export default App;
