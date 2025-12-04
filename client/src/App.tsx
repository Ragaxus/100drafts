import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import Draft from './components/Draft.tsx';
import DraftInfo from '../../shared/DraftInfo.ts'
import {Suspense, use, useState} from 'react';

const getAllDraftInfo = () => axios.get<DraftInfo[]>('/drafts');
const draftInfoPromise = getAllDraftInfo();

function App() {
  
  const allDraftInfo = use(draftInfoPromise);

  const drafts = allDraftInfo.data.sort((a,b) => b.draftNumber - a.draftNumber);

  const [draftDisplayStatus, setDraftDisplayStatus] = useState(new Array<boolean>(drafts.length).fill(false));

  const handleDraftClick = (idx: number) => {
    const newDraftDisplayStatus = draftDisplayStatus.map((status, status_idx) => (idx === status_idx) ? !status : status );
    setDraftDisplayStatus(newDraftDisplayStatus);
  }

  return (<div className="App d-flex flex-column">
      <Suspense>
        {drafts.map((info, idx) => <Draft key={info.draftNumber} info={info} isOpen={draftDisplayStatus[idx]} onClick={() => handleDraftClick(idx)} />)}
      </Suspense>
    </div>
  );
}

export default App;
