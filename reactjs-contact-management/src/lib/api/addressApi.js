// Create Address
export async function addressCreate(
  token,
  { id, street, city, province, country, postal_code }
) {
  return await fetch(
    `${import.meta.env.VITE_API_PATH}/contacts/${id}/addresses`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: token,
      },
      body: JSON.stringify({
        street,
        city,
        province,
        country,
        postal_code,
      }),
    }
  );
}

// Get AddressList dalam bentuk array
export async function getAddressList(token, id) {
  return await fetch(
    `${import.meta.env.VITE_API_PATH}/contacts/${id}/addresses`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: token,
      },
    }
  );
}

// Get Address Detail
export async function getAddressDetail(token, id, addressId) {
  return await fetch(
    `${import.meta.env.VITE_API_PATH}/contacts/${id}/addresses/${addressId}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: token,
      },
    }
  );
}

// Address Update
export async function addressUpdate(
  token,
  { id, addressId, street, city, province, country, postal_code }
) {
  return await fetch(
    `${import.meta.env.VITE_API_PATH}/contacts/${id}/addresses/${addressId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: token,
      },
      body: JSON.stringify({
        street,
        city,
        province,
        country,
        postal_code,
      }),
    }
  );
}

// Delete Address
export async function addressDelete(token, id, addressId) {
  return await fetch(
    `${import.meta.env.VITE_API_PATH}/contacts/${id}/addresses/${addressId}`,
    {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        Authorization: token,
      },
    }
  );
}
