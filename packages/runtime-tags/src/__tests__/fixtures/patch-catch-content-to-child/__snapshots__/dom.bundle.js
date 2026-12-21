// tags/box.marko
const $template = "<div><!></div>";
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content(0);

// template.marko
const $box_content__input_label = /*@__PURE__*/ _closure_get_setup("a3", 8, ($scope) => _text($scope.c, $scope._._.f), ($scope) => $scope._._, "a8", 0);
const $box_content__setup = ($scope) => {
	$box_content__input_label($scope);
	$box_content__count($scope);
	$box_content__err_message($scope);
};
const $box_content__count = /*@__PURE__*/ _closure_get_setup("a4", 10, ($scope) => _text($scope.b, $scope._._.h), ($scope) => $scope._._);
const $box_content__err_message = /*@__PURE__*/ _closure_get_setup("a5", 11, ($scope) => _text($scope.a, $scope._.d));
const $box_content = /*@__PURE__*/ _content$1("a2", "<span><!> <!> <!></span>", "D%c%c%", $box_content__setup);
const $catch_content__setup = ($scope) => $input_content_direct($scope.a, $box_content($scope));
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content__err_message = /*@__PURE__*/ _const(3, /* @__PURE__ */ _closure($box_content__err_message));
const $catch_content = _content$1("a1", $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $catch_content__setup, $catch_content__$params);
const $count__closure = /*@__PURE__*/ _closure($box_content__count);
const $count = /*@__PURE__*/ _fill("a7", /*@__PURE__*/ _let(7, ($scope) => {
	_text($scope.b, $scope.h);
	$count__closure($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
