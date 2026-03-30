
import GithubRepos from './components/GithubUserProfile/GithubRepos/GithubRepos'
import GithubUserProfile from './components/GithubUserProfile/GithubUserProfile'
import './App.css'
function App() {

  return (
    <div className="app-layout">
      <GithubUserProfile />
      <GithubRepos />
    </div>
  )
}

export default App
