function exercise1Promise() {
  return delay(1000, 'Hello')
    .then(result => {
      console.log(result);
      return result;
    });
}

exercise1Promise();