export const museumsOfCity = (museums, city) => {
    return museums.filter(museum => museum.city === city);
};

export const firstMuseumOfCity = (museums, city) => {
    return museums.find(museum => museum.city === city);
};