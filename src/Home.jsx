import { userContext } from 'react'
import { AppContext } from '../AppContext';
const Home =() => {
const { projectTitle } = useContext(appContext);
return(
<div>
<h1>{projectTitle}</h1>
<p>This is the home page.</p>
</div>
);
};
export default Home;