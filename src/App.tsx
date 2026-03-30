
import GithubRepos from './components/GithubRepos/GithubRepos'
import GithubUserProfile from './components/GithubUserProfile/GithubUserProfile'
import TodoList from './components/TodoList/TodoList'
import './App.css'
function App() {

  return (
    <>
    <div className="app-layout">
      <GithubUserProfile />
      <GithubRepos />
    </div>
    <TodoList />
    </>
  )
}

export default App
