import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";

const MapPage = () => {
  const lagosCenter = { lat: 6.5244, lng: 3.3792 };
  return (
    <>
      <APIProvider apiKey={import.meta.env.VITE_API_KEY}>
        <div style={{ height: "100vh" }}>
          <Map
            zoom={15}
            center={lagosCenter}
            mapId={import.meta.env.VITE_GOOGLE_MAP_ID}
          ></Map>
        </div>
      </APIProvider>
    </>
  );
};

export default MapPage;
