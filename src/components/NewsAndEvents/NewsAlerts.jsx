import React from "react";
import News from "./News/News";
import Events from "./Events/Events";
import Feeds from "./Feeds/Feeds";

const NewsAlerts = () => {
  return (
    <div className=" container pt-24">
      <div>
        <h1 className=" font-bold text-4xl text-center">
          News And <span className=" text-primary">Alerts</span>
        </h1>
      </div>
      <div>
<News />
<Events/>
<Feeds/>

      </div>

     </div>
  );
};

export default NewsAlerts;
