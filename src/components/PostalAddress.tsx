import { site } from "@/lib/site";

const PostalAddress = () => (
  <address>
    {site.name}
    <br />
    {site.address.street}
    <br />
    {site.address.city}
    <br />
    {site.address.country}
  </address>
);

export default PostalAddress;
