// tags/make.marko
const $_return = ($scope) => function() {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_resumed[_filled_id("b0 c")] = $_return;

// tags/user.marko
const $input_api_go__script = _script_patch(_filled_id("c0 f"), ($scope) => {
	{
		const el = $scope.b;
		el.textContent += el.fn === $scope.f ? "same;" : "new;";
		el.fn = $scope.a.onclick = $scope.f;
	}
});
