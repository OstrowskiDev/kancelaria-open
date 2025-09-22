import { useState } from "react"
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  InfoWindow,
} from "@react-google-maps/api"

const containerStyle = {
  width: "100%",
  maxWidth: "756px",
  minWidth: "300px",
  height: "496px",
  borderTop: "2px solid #CCB083",
  borderBottom: "1px solid #2C334C",
}

const center = {
  lat: 52.53629925913922,
  lng: 17.597660480445434,
}

const businessLocation = {
  lat: 52.53639425672074,
  lng: 17.59778516819433,
}

export default function GoogleDynamicMaps() {
  const [isInfoWindowOpen, setIsInfoWindowOpen] = useState(false)
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
  })

  return isLoaded ? (
    <GoogleMap
      aria-hidden="true"
      mapContainerStyle={containerStyle}
      center={center}
      zoom={18.2}
      options={{
        mapTypeId: "roadmap", 
        mapTypeControl: false, 
        streetViewControl: false, 
        rotateControl: false, 
        scaleControl: false,
        fullscreenControl: false,
        zoomControl: true,
        clickableIcons: false,
        styles: [
          {
            featureType: "poi",
            stylers: [{ visibility: "on" }],
          },
        ],
      }}
    >
      <Marker
        position={businessLocation}
        onClick={() => setIsInfoWindowOpen(true)}
      />

      {isInfoWindowOpen && (
        <InfoWindow
          position={businessLocation}
          onCloseClick={() => setIsInfoWindowOpen(false)}
        >
          <div className="kancelaria-poi-container ">
            <p className="uppercase font-semibold">Kancelarie Adwokackie</p>
            <p>Adwokat Judyta Ciesielska</p>
            <p>Adwokat Katarzyna Markiewicz</p>
            <p className="italic">ul. Franciszkańska 1/1,</p>
            <p className="italic">62-200 Gniezno</p>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  ) : (
    <></>
  )
}
