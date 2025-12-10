import GLOBALS from "../Globals"
const API = `${GLOBALS.API}/activities`
const EXPO_APP_API = `${GLOBALS.API}`

export const getActivities = async () => {
    const res = await fetch(API)
    const activities = await  res.json()
    return activities
}

export const getData = async (url, configuration = {}) => {
  try {
    const config = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...configuration.headers,
      },
      ...configuration,
    };

    const response = await fetch(`${EXPO_APP_API}/${url}`, config);

    if (!response.ok) {
      throw new Error("Error al procesar solicitud: " + response.statusText);
    }
    const data = await response.json();

    if (!data.hasOwnProperty("responseCode")) {
      throw new Error("Error al procesar solicitud: " + response.statusText);
    }

    return {
      data,
      status: response.status,
      statusText: response.statusText,
    };
  } catch (error) {
    console.log("Error en la solicitud GET:", error.message);
    return {
      data: {
        responseCode: null,
        responseMessage: {
          message: error.message,
          data: [],
        },
      },
    };
  }
};

export const getActivity= async (id) => {
    const res = await fetch(`${API}/${id}`)
    return await res.json()
}

export const saveActivity= async (newActivity) => {
    const res = await fetch(API, {
        method: 'POST',
        headers: {Accept: 'application/json', 'Content-Type': 'application/json'},
        body: JSON.stringify(newActivity)
    })

    return res.status
}

export const deleteActivity= async (id) => {
    await fetch(`${API}/${id}`, {
        method: 'DELETE',
        headers: {Accept: 'application/json', 'Content-Type': 'application/json'}
    })
}


export const updateActivity= async (id, taskUpdate) => {
    const res = await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: {Accept: 'application/json', 'Content-Type': 'application/json'},
        body: JSON.stringify(taskUpdate)
    })

    return res
}
export const putData = async (url, body, configuration = {}) => {
  try {
    const config = {
      method: "PUT", // Cambiado a PUT para actualizar
      headers: {
        "Content-Type": "application/json",
        ...configuration.headers,
      },
      body: JSON.stringify(body), // Cuerpo de la solicitud con los datos a actualizar
      ...configuration,
    };

    const response = await fetch(`${EXPO_APP_API}/${url}`, config);

    if (!response.ok) {
      throw new Error("Error al procesar solicitud: " + response.statusText);
    }

    const data = await response.json();

    if (!data.hasOwnProperty("responseCode")) {
      throw new Error("Error al procesar solicitud: " + response.statusText);
    }

    return {
      data,
      status: response.status,
      statusText: response.statusText,
    };
  } catch (error) {
    console.log("Error en la solicitud PUT:", error.message);
    return {
      data: {
        responseCode: null,
        responseMessage: {
          message: error.message,
          data: [],
        },
      },
    };
  }
};


export const postData = async (url, body, configuration = {}) => {
  try {
    const config = {
      method: "POST", // Cambiado a POST para actualizar
      headers: {
        "Content-Type": "application/json",
        ...configuration.headers,
      },
      body: JSON.stringify(body), // Cuerpo de la solicitud con los datos a actualizar
      ...configuration,
    };

    const response = await fetch(`${EXPO_APP_API}/${url}`, config);

    const data = await response.json();

    if (!data.hasOwnProperty("responseCode")) {
      throw new Error("Error al procesar solicitud: " + response.statusText);
    }
    console.log(data)

    return {
      data,
      status: response.status,
      statusText: response.statusText,
    };
  } catch (error) {
    console.log("Error en la solicitud POST:", error.message);
    return {
      data: {
        responseCode: null,
        responseMessage: {
          message: error.message,
          data: [],
        },
      },
    };
  }
};
