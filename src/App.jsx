import React, { useState, useEffect } from 'react';


const response = {
  page: 1,
  results: [
    {
      userId: 1,
      id: 1,
      title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 2,
      title: "qui est esse",
      body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 3,
      title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
      body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 4,
      title: "eum et est occaecati",
      body: "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 5,
      title: "nesciunt quas odio",
      body: "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque",
      image: "https://picsum.photos/500",
    },
  ],
};

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`Nilai angka mencapai ${count}, yang mana habis dibagi 10!`);
    }
  }, [count]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      

      <nav className="flex justify-between items-center p-4 bg-indigo-600 text-white shadow-md">
        <div className="font-bold text-xl tracking-wide">
          Arkaan Pasya Seplitara
        </div>
        <ul className="flex space-x-6 font-medium">
          <li className="hover:text-indigo-200 cursor-pointer transition">Home</li>
          <li className="hover:text-indigo-200 cursor-pointer transition">Profile</li>
          <li className="hover:text-indigo-200 cursor-pointer transition">About Me</li>
        </ul>
      </nav>

      <main className="p-8 max-w-6xl mx-auto space-y-12">
        

        <section className="bg-white p-8 rounded-lg shadow-sm border text-center max-w-md mx-auto">
          <h2 className="text-2xl font-extrabold mb-6">Counter Demo</h2>
          <div className="text-6xl font-semibold mb-8">{count}</div>
          <div className="flex justify-center space-x-4">
            <button 
              onClick={() => setCount(count - 1)} 
              className="px-6 py-2 bg-indigo-100 text-indigo-700 font-bold rounded-md hover:bg-indigo-200 transition"
            >
              -
            </button>
            <button 
              onClick={() => setCount(0)} 
              className="px-6 py-2 bg-indigo-100 text-indigo-700 font-bold rounded-md hover:bg-indigo-200 transition"
            >
              Reset
            </button>
            <button 
              onClick={() => setCount(count + 1)} 
              className="px-6 py-2 bg-indigo-100 text-indigo-700 font-bold rounded-md hover:bg-indigo-200 transition"
            >
              +
            </button>
          </div>
        </section>


        <section>
          <h2 className="text-2xl font-bold mb-6 border-b pb-2">Posts Data</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {response.results.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-sm border overflow-hidden hover:shadow-md transition">
                <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-2 capitalize leading-tight">{item.title}</h3>
                  <p className="text-gray-600 text-sm whitespace-pre-line">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;