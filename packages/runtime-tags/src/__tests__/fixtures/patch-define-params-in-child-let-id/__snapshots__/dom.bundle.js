// tags/card.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $c = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $dynamicTag($scope, $scope.f, ($_) => ({ n: 2 }))));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$c($scope, void 0);
}));

// template.marko
const $Row_content__walks = " D l";
const $Row_content__template = "<em> </em>";
const $Row_content__input_label__OR__uid = /*@__PURE__*/ _or_setup("a3", 6, ($scope) => _attr($scope.a, "title", $scope._.e + " " + $scope.f));
const $Row_content__input_label = /*@__PURE__*/ _closure_get_setup("a1", 6, $Row_content__input_label__OR__uid, 0, "a2", 0);
const $Row_content__uid = /*@__PURE__*/ _const(5, $Row_content__input_label__OR__uid);
const $Row_content__setup = ($scope) => {
	$Row_content__input_label($scope);
	$Row_content__uid($scope, _id($scope));
};
const $Row_content__n = ($scope, n) => _text($scope.b, n);
const $Row_content__$params = ($scope, $params2) => $Row_content__$temp($scope, $params2[0]);
const $Row_content__$temp = ($scope, $temp) => $Row_content__n($scope, $temp.n);
const $Row_content = _content("a0", $Row_content__template, $Row_content__walks, $Row_content__setup, $Row_content__$params);
