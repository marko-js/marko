// tags/child.marko
const $template = "<span> </span>";
const $setup__script$1 = _script("b3", ($scope) => console.log("setup"));
const $setup = $setup__script$1;
const $input_message__script = _script_patch(_filled_id("b2 d"), ($scope) => console.log("message", $scope.d));
const $input_message = /*@__PURE__*/ _const(3, ($scope) => {
	_text($scope.a, $scope.d);
	$input_message__script($scope);
});
const $input_label__script = _script_patch(_filled_id("b1 e"), ($scope) => console.log("label", $scope.e));
const $input_label = /*@__PURE__*/ _const(4, $input_label__script);
const $input_count__script = _script_patch(_filled_id("b0 f"), ($scope) => console.log("count", $scope.f));
const $input_count = /*@__PURE__*/ _const(5, $input_count__script);

// template.marko
const $catch_content__input_msg = /*@__PURE__*/ _closure_get_setup("a2", 8, ($scope) => $input_label($scope.a, $scope._.f), 0, "a7", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_msg($scope);
	$catch_content__count($scope);
	$setup($scope.a);
};
const $catch_content__count = /*@__PURE__*/ _closure_get_setup("a3", 10, ($scope) => $input_count($scope.a, $scope._.h));
const $catch_content__$params = ($scope, err) => $input_message($scope.a, err?.message);
const $catch_content = _content$1("a1", $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $catch_content__setup, $catch_content__$params);
const $count__closure = /*@__PURE__*/ _closure($catch_content__count);
const $count = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(7, ($scope) => {
	_text($scope.b, $scope.h);
	$count__closure($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
