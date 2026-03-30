import  { useQuery } from "@tanstack/react-query";
import type { GitHubUser, GitHubRepo } from "../types";

const GITHUB_USERNAME = 'StringerBell69';

export function useGithubUser() {
  return useQuery({
    queryKey: ['githubUser'],
    queryFn: () =>
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`)
        .then(res => {
          if (!res.ok) throw new Error('Failed to fetch user');
          return res.json() as Promise<GitHubUser>;
        }),
  });
}

export function useGithubRepos() {
  return useQuery({
    queryKey: ['githubRepos'],
    queryFn: () =>
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos`)
        .then(res => {
          if (!res.ok) throw new Error('Failed to fetch repos');
          return res.json() as Promise<GitHubRepo[]>;
        }),
  });
}

