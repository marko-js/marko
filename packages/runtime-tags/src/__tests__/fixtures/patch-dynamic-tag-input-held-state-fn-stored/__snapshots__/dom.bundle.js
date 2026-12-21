// template.marko
const $Show_content__fn__script = _script("a2", ($scope) => $scope.a.onclick = $scope.d);
const $Show_content__fn = /*@__PURE__*/ _const(3, $Show_content__fn__script);
const $Show_content__$params = ($scope, $params2) => $Show_content__fn($scope, $params2[0].fn);
const $Show_content = _content("a1", "<button>call</button>", " ", 0, $Show_content__$params);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_on__OR__Show__OR__inc = /*@__PURE__*/ _or_setup("a4", 9, ($scope) => $dynamicTag($scope, $scope.e ? $scope.h : null, ($_) => ({ fn: $scope.i })), 2);
const $inc2 = /*@__PURE__*/ _const(8, $input_on__OR__Show__OR__inc);
const $count = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(6, ($scope) => $inc2($scope, $inc($scope))));
const $inc = ($scope) => () => {
	$count($scope, +$scope.g + 1);
	document.getElementById("out").textContent = "v:" + $scope.g;
};
_resumed.a0 = $inc;
