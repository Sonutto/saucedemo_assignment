/**
 * Test Users Data
 */

export interface User {
  username: string;
  password: string;
}

export const users = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  } as User,

  // For testing with other users in the future
  locked: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  } as User,

  problem: {
    username: 'problem_user',
    password: 'secret_sauce',
  } as User,
};
