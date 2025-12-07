import { Link, useParams } from "react-router";
import { useEffectOnce, useLocalStorage } from "react-use";
import { getContactDetail } from "../../lib/api/contactApi";
import { useRef, useState } from "react";
import { alertError, alertSuccess } from "../../lib/alert";
import { addressUpdate, getAddressDetail } from "../../lib/api/addressApi";
import AddressForm from "./AddressForm";

export default function AddressEdit() {
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [province, setProvince] = useState("");
  const [country, setCountry] = useState("");
  const [postal_code, setPostalCode] = useState("");
  const [contact, setContact] = useState({});

  const [token, _] = useLocalStorage("token", "");
  const { id, addressId } = useParams();
  const autoFocusInput = useRef(null);

  // Update Address
  async function handleAddressUpdate(e) {
    e.preventDefault();

    const response = await addressUpdate(token, {
      id,
      addressId,
      street,
      city,
      province,
      country,
      postal_code,
    });
    const responseBody = await response.json();
    console.log(responseBody);

    if (response.status === 200) {
      await alertSuccess("Address Updated Successfully!");
      setTimeout(() => {
        autoFocusInput.current?.focus();
      }, 500);
    } else {
      await alertError(responseBody.errors);
    }
  }

  // Menampilkan Contact Detail
  async function fetchContactDetail() {
    const response = await getContactDetail(token, id);
    const responseBody = await response.json();
    console.log(responseBody);

    if (response.status === 200) {
      setContact(responseBody.data);
    } else {
      await alertError(responseBody.errors);
    }
  }

  // Menampilkan Address Detail
  async function fetchAddressDetail() {
    const response = await getAddressDetail(token, id, addressId);
    const responseBody = await response.json();
    console.log(responseBody);

    if (response.status === 200) {
      setStreet(responseBody.data.street);
      setCity(responseBody.data.city);
      setProvince(responseBody.data.province);
      setCountry(responseBody.data.country);
      setPostalCode(responseBody.data.postal_code);
    } else {
      await alertError(responseBody.errors);
    }
  }

  useEffectOnce(() => {
    fetchContactDetail().then(() => console.log("Contact Detail Fetched!"));
    fetchAddressDetail().then(() => console.log("Address Detail Fetched!"));
  });

  return (
    <>
      <div>
        <div className="flex items-center mb-6">
          <Link
            to={`/dashboard/contacts/${id}`}
            className="text-blue-400 hover:text-blue-300 mr-4 flex items-center transition-colors duration-200"
          >
            <i className="fas fa-arrow-left mr-2" /> Back to Contact Details
          </Link>
          <h1 className="text-2xl font-bold text-white flex items-center">
            <i className="fas fa-map-marker-alt text-blue-400 mr-3" /> Edit
            Address
          </h1>
        </div>
        <div className="bg-gray-800 bg-opacity-80 rounded-xl shadow-custom border border-gray-700 overflow-hidden max-w-2xl mx-auto animate-fade-in">
          <div className="p-8">
            {/* Contact Information */}
            <div className="mb-6 pb-6 border-b border-gray-700">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4 shadow-md">
                  <i className="fas fa-user text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-white">
                    {contact.first_name} {contact.last_name}
                  </h2>
                  <p className="text-gray-300 text-sm">
                    {contact.email} • {contact.phone}
                  </p>
                </div>
              </div>
            </div>

            <AddressForm
              onSubmit={handleAddressUpdate}
              street={street}
              city={city}
              province={province}
              country={country}
              postal_code={postal_code}
              setStreet={setStreet}
              setCity={setCity}
              setProvince={setProvince}
              setCountry={setCountry}
              setPostalCode={setPostalCode}
              id={id}
              submitLabel={"Save Changes"}
              icon={"fas fa-save"}
              autoFocusInput={autoFocusInput}
            />
          </div>
        </div>
      </div>
    </>
  );
}
