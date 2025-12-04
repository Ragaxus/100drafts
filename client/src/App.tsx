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

  let initialDraftDisplayStatus: {[number: number]: boolean} = {};
  drafts.forEach(draft => initialDraftDisplayStatus[draft.draftNumber] = false);
  const [draftDisplayStatus, setDraftDisplayStatus] = useState(initialDraftDisplayStatus);

  const handleDraftClick = (idx: number) => {
    const newDraftDisplayStatus = {
      ...draftDisplayStatus,
      [idx]: !draftDisplayStatus[idx]
    }
    setDraftDisplayStatus(newDraftDisplayStatus);
  }

  return (<div className="App d-flex flex-column">
      <Suspense>
        {drafts.map((info) => <Draft key={info.draftNumber} info={info} isOpen={draftDisplayStatus[info.draftNumber]} onClick={() => handleDraftClick(info.draftNumber)} />)}
      </Suspense>
    </div>
  );
}

export default App;
