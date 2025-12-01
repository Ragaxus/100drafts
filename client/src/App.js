import './App.css';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import DraftSummary from './components/DraftSummary.tsx';
import {Suspense, use} from 'react';

const getDraftSummaries = () => axios.get('/drafts')
const summariesPromise = getDraftSummaries();

function App() {

  
  const summaries = use(summariesPromise);

  return (
    <div className="App d-flex flex-column">
      <Suspense>
        {summaries.map(summary => <DraftSummary {...summary} />)}
      </Suspense>
    </div>
  );
}

export default App;
