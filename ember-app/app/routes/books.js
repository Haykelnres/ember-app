import Route from '@ember/routing/route';

export default Route.extend({
  model: function() {
    return fetch('https://teststand.t-mobis.ru/Books')
      .then(function(response) {
        return response.text();
      })
      .then(function(jsonString) {
    
        var booksArray = JSON.parse(JSON.parse(jsonString));
          
        return booksArray.map(function(book) {
          return {
            id: book.ID,
            name: book.Name,
            author: book.Author,
            pages: book.Pages
        };
        });
      })
      .catch(function(error) {
        console.error('Error:', error);
        return [];
      });
  }
});
