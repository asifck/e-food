// pages/admin/index.js
import { verifyToken } from '../../lib/auth';
import  AdminLayout  from '../admin/layout';


export async function getServerSideProps({ req }) {
  const token = req.cookies.token;

  if (!token) {
    return {
      redirect: {
        destination: '/admin/login',
        permanent: false,
      },
    };
  }

  const user = verifyToken(token);

  if (!user) {
    return {
      redirect: {
        destination: '/admin/login',
        permanent: false,
      },
    };
  }

  return {
    props: { user },
  };
}

export default function Admin({ user }) {
  return (
    <AdminLayout>
      <h1 className='text-black'>Welcome, {user.email}</h1>
    </AdminLayout>
  );
}
