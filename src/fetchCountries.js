const fields = ['name', 'capital', 'population', 'flags', 'languages'];

export const fetchCountries = name => {
    return fetch(
      `https://api.restcountries.com/countries/v5/name?q=${name}&fields=${fields.join(',')}`, 
      { headers: 
        { 'Authorization': 'Bearer rc_live_e5f8129f809a491498f64c2152056cda' }
      }).then(response => {
    if (!response.ok) {
      throw new Error(response.status);
    }
    return response.json();
  });

};
