import { useGithubRepos } from "../../../hooks/useGithub";
import { CircularProgress} from "@mui/material";
import { Star, GitFork } from "lucide-react";
import "./GithubRepos.css";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

export default function GithubRepos() {
    const { data, isLoading, error } = useGithubRepos();

    if (isLoading) {
        return <CircularProgress />;
    }

    if (error) {
        return <div>Error: {error.message}</div>;
    }

    if (!data) {
        return <div>No repos found</div>;
    }

   return (
  <div className="repos__grid">
    {data.map(repo => (
      <Card key={repo.id} className="repo__card__horizontal">
          <CardContent className="card__content__left">
            <Typography 
              variant="h6" 
              className="repo__title" 
              onClick={() => window.open(repo.html_url, '_blank')}
            >
              {repo.name}
            </Typography>
            <Typography variant="body2" className="repo__description">
              {repo.description}
            </Typography>
            <div className="repo__footer">
              <Typography variant="caption">
                {repo.language} <Star className="icon" /> {repo.stargazers_count} <GitFork className="icon" /> {repo.forks_count}
              </Typography>
            </div>
          </CardContent>
      </Card>
    ))}
  </div>
);
      
  

}