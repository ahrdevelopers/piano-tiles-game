// Opens the 'more games' link
function famobi_openMoreGamesLink(){
	window.famobi.moreGamesLink();
}

// Returns the link to the image to display as the 'More Games' button
function famobi_getMoreGamesImage(){
	return "../../../../../.."+window.famobi.getMoreGamesButtonImage(); // This should be the path to an image in the html5contents folder
}

// Returns the width of the button
function famobi_getMoreGamesButtonWidth(){
	return 600;
}

// Returns the height of the button
function famobi_getMoreGamesButtonHeight(){
	return 253;
}

// Returns the scale of the button to display in the game
function famobi_getMoreGamesButtonScale(){
	return 0.25;
}
