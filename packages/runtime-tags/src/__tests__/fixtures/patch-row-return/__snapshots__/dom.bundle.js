// tags/price.marko
const $template = "<b> </b>";
const $input_cents = /*@__PURE__*/ _const(3, ($scope) => {
	_text($scope.a, $scope.d);
	_return($scope, $scope.d > 1e3 ? "expensive" : "cheap");
});

// tags/rows.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(2);
const $input_rows__OR__input_content__OR__pick = /*@__PURE__*/ _or_setup("c2", 8, ($scope) => $dynamicTag($scope, $scope.g, ($_) => ({ row: $scope.f[$scope.h % $scope.f.length] })), 2);
const $pick = /*@__PURE__*/ _fill("c1", /*@__PURE__*/ _let(7, $input_rows__OR__input_content__OR__pick));
const $setup__script = _script("c0", ($scope) => _on($scope.a, "click", function() {
	$pick($scope, +$scope.h + 1);
}));

// template.marko
const $rows_content__label = _var_resume("a0", ($scope, label) => _text($scope.c, label));
const $rows_content__$params = ($scope, $params2) => $input_cents($scope.a, $params2[0].row?.cents);
const $rows_content__setup = ($scope) => _var($scope, 0, $rows_content__label);
const $rows_content = _content$1("a1", /*@__PURE__*/ ((_w0) => `${_w0} <em> </em>`)($template), /*@__PURE__*/ ((_w0) => `0${_w0}&bD l`)("D l"), $rows_content__setup, $rows_content__$params);
