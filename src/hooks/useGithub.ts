import { useQuery } from "@tanstack/react-query";
import type { GitHubUser, GitHubRepo } from "../types";

const GITHUB_USERNAME = 'StringerBell69';

const GITHUB_TOKEN = import.meta.env.VITE_GITHUB_TOKEN;

const getHeaders = () => {
  const headers: HeadersInit = {};
  if (GITHUB_TOKEN) {
    headers.Authorization = `${GITHUB_TOKEN}`;
  }
  return headers;
};

export function useGithubUser() {
  return useQuery({
    queryKey: ['githubUser', GITHUB_USERNAME],
    queryFn: () =>
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers: getHeaders()
      })
        .then(res => {
          if (res.status === 403) throw new Error('API Rate limit exceeded');
          if (!res.ok) throw new Error('Failed to fetch user');
          return res.json() as Promise<GitHubUser>;
        }),
    staleTime: Infinity,
    retry: 1
  });
}

export function useGithubRepos() {
  return useQuery({
    queryKey: ['githubRepos', GITHUB_USERNAME],
    queryFn: () =>
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`, {
        headers: getHeaders()
      })
        .then(res => {
          if (res.status === 403) throw new Error('API Rate limit exceeded');
          if (!res.ok) throw new Error('Failed to fetch repos');
          return res.json() as Promise<GitHubRepo[]>;
        }),
    staleTime: Infinity,
    retry: 1
  });
}