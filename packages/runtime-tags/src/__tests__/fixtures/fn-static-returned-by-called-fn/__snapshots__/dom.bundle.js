// template.marko
const $for_content__setup = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$scope.c();
}));
function $go() {
	document.getElementById("out").textContent = "v:a";
}
_resumed.a0 = $go;
