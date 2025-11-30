import bcrypt from "bcrypt";

export const hashedPassword = async (password) => {
  try {
    const hashPassword = await bcrypt.hash(password, 8);
    return hashPassword;
  } catch (e) {
    console.log(`Error in hashedPassword ${e}`);
  }
};
export const camparePassword = async (password, hashPassword) => {
  try {
    return await bcrypt.compare(password, hashPassword);
  } catch (e) {
    console.log(`Error in CamparePassword ${e}`);
  }
};

