// template.marko
function boom(message) {
	throw new Error(message);
}
const $if_content2__setup = ($scope) => _text($scope.a, boom("late"));
const $if_content__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content2__setup);
const $if_content__open = _fill("a11", /*@__PURE__*/ _let(1, ($scope) => $if_content__if($scope, $scope.b ? 0 : 1)));
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a5", "<p> </p>", "D ", 0, $catch_content__$params);
const $placeholder_content = _content$1("a4", "<em>loading</em>");
const $count = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(8, ($scope) => _text($scope.b, $scope.i)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.i + 1);
}));
