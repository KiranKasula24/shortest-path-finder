import "./index.css";
import React from "react";
import "leaflet/dist/leaflet.css";
import "leaflet-control-geocoder/dist/Control.Geocoder.css";
import { MapContainer, Marker, TileLayer,Popup } from "react-leaflet";
import {Icon} from "leaflet";
import L from "leaflet";

const markers=[];

const customIcon = L.divIcon({
  html: `<i class="fa-solid fa-location-dot" style="
      font-size: 32px;
      color: black;
  "></i>`,
  className: "custom-fa-marker",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

const App = () => {
  return (
    <div id="main">
      <h1>SHORTEST PATH FINDER</h1>
      <div id="searchbar">
        <input type="text" id="from" placeholder="type 'from' address" />
        <input type="text" id="to" placeholder="type 'to' address" />
        <button>search</button>
      </div>
      <MapContainer
        center={[17.4065, 78.4772]}
        zoom={13}
        style={{ height: "100vh", width: "100%" }}
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        <Marker position={[17.368, 78.535]} icon={customIcon}>
          <Popup>
            <h5>i am a popup</h5>
          </Popup>
        </Marker>
        {/* 
        {markers.map((marker) => {
          <Marker position={[17.368, 78.535]} icon={customIcon}></Marker>;
        })} */}
      </MapContainer>
    </div>
  );
};

export default App;
