//^
//^ HEAD
//^

//> HEAD -> IMPORTS
import {Container, createRoot} from 'react-dom/client';
import App from './App.tsx';


//^
//^ APP
//^

//> APP -> CONTENT
createRoot(document.getElementById('root') as Container).render(<App/>);
