function famobi_SubmitScore(score) {
	/*
	score: integer, value can either be positive (higher is better) or negative (lowest score wins!)
	*/
    try { window.famobi.submitHighscore("", score); } catch (e) {}
}

function famobi_ShowScores() {
	return false;
}

function famobi_hasHighscores() {
	return true;
}

function famobi_ready() {
	return (window.famobi != null);
}

function famobi_showAd() {
	window.famobi.showAd();
}