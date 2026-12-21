// tags/later.marko
function seen(label) {
	console.log(`rendered ${label}`);
	return label;
}
const $n__script = _script("c0", ($scope) => console.log(`effect ${$scope.c}`));
const $n = /*@__PURE__*/ _fill("c2", /*@__PURE__*/ _let(2, ($scope) => {
	_text($scope.b, seen(`later ${$scope.c}`));
	$n__script($scope);
}));
const $setup__script$1 = _script("c1", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.c + 1);
}));

// tags/boundary.marko
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("b1", "<p> </p>", "D ", 0, $catch_content__$params);

// template.marko
function boom(message) {
	throw new Error(message);
}
const $if_content2__setup = ($scope) => _text($scope.a, boom("first"));
const $if_content__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content2__setup);
const $if_content__open = _fill("a14", /*@__PURE__*/ _let(1, ($scope) => $if_content__if($scope, $scope.b ? 0 : 1)));
const $placeholder_content = _content$1("a8", "<em>loading</em>");
const $count = /*@__PURE__*/ _fill("a9", /*@__PURE__*/ _let(9, ($scope) => _text($scope.b, $scope.j)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.j + 1);
}));
