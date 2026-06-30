const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3001/api/custom-items'

const handleResponse = async (res) => {
  if (!res.ok) {
    let errorMessage = 'Something went wrong. Please try again.'

    try {
      const errorData = await res.json()
      errorMessage = errorData.message || errorData.code || errorMessage
    } catch {
      errorMessage = 'Server returned an invalid response.'
    }

    throw new Error(errorMessage)
  }

  return res.json()
}

export const getAllCustomItems = async () => {
  try {
    const res = await fetch(API_URL)
    return await handleResponse(res)
  } catch (error) {
    throw new Error(error.message || 'Failed to fetch custom items.')
  }
}

export const getCustomItemById = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`)
    return await handleResponse(res)
  } catch (error) {
    throw new Error(error.message || 'Failed to fetch custom item.')
  }
}

export const createCustomItem = async (item) => {
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(item)
    })

    return await handleResponse(res)
  } catch (error) {
    throw new Error(error.message || 'Failed to create custom item.')
  }
}

export const updateCustomItem = async (id, item) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(item)
    })

    return await handleResponse(res)
  } catch (error) {
    throw new Error(error.message || 'Failed to update custom item.')
  }
}

export const deleteCustomItem = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })

    return await handleResponse(res)
  } catch (error) {
    throw new Error(error.message || 'Failed to delete custom item.')
  }
}