// tags/label.marko
const $template$1 = "<em> </em>";
const $input_text = ($scope, input_text) => _text($scope.a, input_text);

// tags/rows.marko
const $template = "<!><!><!>";
const $for = /*@__PURE__*/ _for_of_unkeyed(0, $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), /* @__PURE__ */ _fill_global_for("c1", 0, ($scope) => $input_text($scope.a, $scope.$.brand + $scope.M), "brand"));
function $setup($scope) {
	$for($scope, [[1, 2]]);
}

// template.marko
const $if_content__setup = ($scope) => $setup($scope.a);
const $if = /*@__PURE__*/ _if(2, /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(3, ($scope) => $if($scope, $scope.d ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.d);
}));
