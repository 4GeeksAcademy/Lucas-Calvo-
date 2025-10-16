import React from "react";
import React, { useState } from 'react';


//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {
	const [selectedColor, setSelectedColor ] = useState("red");

	
	return (
		<div className="traffic-light">
            <div class="light red"></div>
			<div class="light yellow"></div>
			<div class="light green"></div>


			
		</div>
	);
};

export default Home;