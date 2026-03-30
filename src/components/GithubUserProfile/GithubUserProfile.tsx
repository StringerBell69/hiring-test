import { useGithubUser } from "../../hooks/useGithub";
import { CircularProgress } from "@mui/material";
import "./GithubUserProfile.css";
import {UsersRound, MapPin, Building} from 'lucide-react';

export default function GithubUserProfile() {
    const { data, isLoading, error } = useGithubUser();

    if (isLoading) {
        return <CircularProgress />;
    }

    if (error) {
        return <div>Error: {error.message}</div>;
    }

    if (!data) {
        return <div>No user data found</div>;
    }

    return (
        <div className="profile">
            <img className="profile__avatar" src={data.avatar_url} alt={data.login} />
           <div style={{ textAlign: 'left' }}>
                {data.name && <p className="profile__name">{data.name}</p>}
                <p className="profile__login">{data.login}</p>
            </div>
            <p className="profile__bio">{data.bio ?? "No bio"}</p>
            <div className="profile__meta">
                {data.location && <span><MapPin className="icon" /> {data.location}</span>}
                {data.company && <span><Building className="icon" /> {data.company}</span>}
            </div>
            <div className="profile__stats">
                <span><UsersRound className="icon" /> <strong>{data.followers}</strong> followers <strong>{data.following}</strong> following</span> 
                
            </div>
        </div>
    );
}