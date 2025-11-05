import React from 'react';
import { useParams } from 'react-router-dom';
import UserProfile from '../components/profile/UserProfile';
import Layout from '../components/layout/Layout';

const Profile = () => {
  const { userId } = useParams();

  return (
    <Layout>
      <UserProfile />
    </Layout>
  );
};

export default Profile;