import Signup from "../signup";
import { Grid } from "../cards";
import { posts } from "../data";
export default function Newsletter() {
  return (
    <>
      <Signup />
      <Grid items={posts.slice(4, 7)} dated />
    </>
  );
}
