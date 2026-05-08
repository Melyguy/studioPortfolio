"use client";

import { useEffect, useState } from 'react';
import {fetchGitHubRepos} from '../../lib/github';
import { Repo } from '../../lib/github';

export default function GithubPFP() {
  const [repo, setRepo] = useState<Repo[]>([]);

  useEffect(() => {
    fetchGitHubRepos().then(setRepo);
  }, []);

    return (
        <div className="hidden group-hover:flex w-8 h-8 rounded-full hover:w-9 hover:h-9 hover:border-black hover:border-2 transition-all duration-300 overflow-hidden border border-white backdrop-blur-md shadow-md justify-center items-centers">
            <img src={repo[0]?.owner.avatar_url} alt="Logo"/>
        </div>
    );
}