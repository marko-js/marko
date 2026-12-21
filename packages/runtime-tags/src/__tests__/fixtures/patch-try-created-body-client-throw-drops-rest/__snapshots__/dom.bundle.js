// tags/thrower.marko
function boom(message) {
	throw new Error(message);
}
const $if_content__setup = ($scope) => _text($scope.a, boom("body"));
const $if = /*@__PURE__*/ _if(1, "<p> </p>", "D ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("c1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script$1 = _script("c0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.c);
}));

// tags/later.marko
function seen(label) {
	console.log(`rendered ${label}`);
	return label;
}
const $count__script = _script("b0", ($scope) => console.log(`effect ${$scope.c}`));
const $count = /*@__PURE__*/ _fill("b2", /*@__PURE__*/ _let(2, ($scope) => {
	_text($scope.b, seen(String($scope.c)));
	$count__script($scope);
}));
const $setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.c + 1);
}));

// template.marko
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a0", "<b> </b>", "D ", 0, $catch_content__$params);
