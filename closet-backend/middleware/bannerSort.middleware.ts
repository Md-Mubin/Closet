const sortBannerByPriority = (req:any, res:any, next:any) => {
    req.meta = req.meta || {};
    req.meta.sort = '-priority'; // descending order
    next();
  };
  
  export default sortBannerByPriority;