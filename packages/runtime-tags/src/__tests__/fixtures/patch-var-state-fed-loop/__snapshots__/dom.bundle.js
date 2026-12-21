// tags/labeler.marko
const $template = "<span> </span>";
const $input_title = /*@__PURE__*/ _const(3, ($scope) => {
	_text($scope.a, $scope.d);
	_return($scope, "[" + $scope.d + "]");
});

// tags/list.marko
const $for_content__input_suffix__OR__item = /*@__PURE__*/ _or_setup("c3", 5, ($scope) => $input_title($scope.a, $scope.e + $scope._.e));
const $for_content__input_suffix = /*@__PURE__*/ _register("c2", /*@__PURE__*/ _for_closure(0, $for_content__input_suffix__OR__item, 5));
const $for_content__setup = ($scope) => {
	$for_content__input_suffix._($scope);
	_var($scope, 0, $for_content__label);
};
const $for_content__label = _var_resume("c0", ($scope, label) => _text($scope.c, label));
const $for = /*@__PURE__*/ _for_of_unkeyed(0, /*@__PURE__*/ ((_w0) => `${_w0}<p> </p>`)($template), /*@__PURE__*/ ((_w0) => `0${_w0}&D l`)("D l"), $for_content__setup, /* @__PURE__ */ _const(4, $for_content__input_suffix__OR__item));
const $input_items = ($scope, input_items) => $for($scope, [input_items]);

// template.marko
const $items = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_items($scope.a, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$items($scope, ["y"]);
}));
