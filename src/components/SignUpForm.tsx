import { useContext } from "react"
import { Context } from "../context/Context";


function SignUpForm() {

  const { formData, setFormData, setAccountDetails} = useContext(Context);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log(formData)
    setAccountDetails(formData)
    setFormData({
      name: "",
      email: "",
      phoneNumber: "",
      password: ""
    })
  }

  const handleOnChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value } = evt.target;

  if (name === 'phoneNumber') {
    if (value === "" || /^\d+$/.test(value)) {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    else return 
  }
  else {
    setFormData(prev => ({
        ...prev,
        [name]: value
      }));
  }

};


  return (
    <div className="min-h-[90vh] flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* <!-- Name --> */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              placeholder="Enter your name"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={handleOnChange}
              required
            />
          </div>

          {/* <!-- Email --> */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              placeholder="Enter your email"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={handleOnChange}
              required
            />
          </div>
          
          {/* <!-- phone no. --> */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Phone No.</label>
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              placeholder="Enter your Phone No."
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={handleOnChange}
              required
            />
          </div>

          {/* <!-- Password --> */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Password</label>
            <input
              type="text"
              name="password"
              value={formData.password}
              placeholder="Enter your password"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={handleOnChange}
              required
            />
          </div>

          {/* <!-- Submit Button --> */}
          <button type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition">
            Create Account
          </button>

        </form>

        {/* <!-- Already have account --> */}
        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?
          <a href="#" className="text-blue-600 font-medium">Login</a>
        </p>

      </div>
    </div>

  )
}

export default SignUpForm