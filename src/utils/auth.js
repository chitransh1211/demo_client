// import {jwtDecode} from 'jwt-decode';

// export const getUserFromToken = () => {
//   const token = localStorage.getItem('token');
//   console.log(token)
//   if (!token) {
//     throw new Error('No token found');
//   }

//   try {
//     const decodedToken = jwtDecode(token);
//     return decodedToken;
//   } catch (error) {
//     console.error('Invalid token:', error.message);
//     throw new Error('Invalid token');
//   }
// };

// // Usage
// const user = getUserFromToken();
// console.log(user);
