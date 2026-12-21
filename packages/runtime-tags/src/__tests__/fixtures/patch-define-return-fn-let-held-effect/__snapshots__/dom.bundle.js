// tags/holder.marko
const $held__script = _script("b2", ($scope) => $scope.c.onclick = $scope.h);
const $held = _fill("b4", /*@__PURE__*/ _let(7, $held__script));
const $fn = _var_resume("b1", $held);
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_resumed[_filled_id("b0 c")] = $_return;
