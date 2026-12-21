// tags/boom.marko
function fail(label) {
	throw new Error("boom " + label);
}
const $input_label__OR__clicked = /*@__PURE__*/ _or_setup("b2", 6, ($scope) => _text($scope.b, $scope.f ? fail($scope.e) : $scope.e));
const $clicked = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, $input_label__OR__clicked));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$clicked($scope, true);
}));

// template.marko
const $placeholder_content = _content$1("a3", "loading");
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a1", "<b> </b>", "D ", 0, $catch_content__$params);
