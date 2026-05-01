import React,{useState} from 'react'
import API from './api/axios'

const App = () => {

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const [form, setForm] = useState({
    title: "",
    price: "",
  });

  // handle file select
  const handleFile = (e) => {
    const selected = e.target.files[0];
    setFile(selected);

    // preview
    setPreview(URL.createObjectURL(selected));
  };

  // upload image
  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await API.post("/upload", formData);
      setImageUrl(res.data.url);
    } catch (err) {
      console.log(err);
    }
  };

  // handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // create product
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/products", {
        ...form,
        image: imageUrl,
      });

      alert("Product created");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
    <h1>Create Product</h1>

      {/* file input */}
      <input type="file" onChange={handleFile} />

      {/* preview */}
      {preview && <img src={preview} width="100" alt="preview" />}

      <br />

      <button onClick={handleUpload}>Upload Image</button>

      <p>Uploaded URL: {imageUrl}</p>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange} />
        <input name="price" placeholder="Price" onChange={handleChange} />

        <button type="submit">Create Product</button>
      </form>
    </div>
  )
}

export default App