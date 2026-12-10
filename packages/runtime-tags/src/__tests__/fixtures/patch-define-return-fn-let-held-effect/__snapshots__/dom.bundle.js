// tags/holder.marko
const $held__script = _script("b3", ($scope) => $scope.c.onclick = $scope.h);
const $held = _fill_let("b4", 7, $held__script);
const $fn = _var_resume("b2", $held);
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_bind_resume("b0 c", $_return);
