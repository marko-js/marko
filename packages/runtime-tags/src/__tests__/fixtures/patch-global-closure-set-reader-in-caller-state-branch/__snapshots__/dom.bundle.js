// tags/wrap.marko
const $template = "<div><!></div>";
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content(0);

// tags/panel.marko
const $wrap_content__z = /*@__PURE__*/ _closure_get_setup("b3", 6, ($scope) => _text($scope.a, $scope._._.f), ($scope) => $scope._._, "b6", 0);
const $wrap_content = /*@__PURE__*/ _content$1("b2", "<em> </em>", "D ", $wrap_content__z);
const $if_content__setup = ($scope) => $input_content_direct($scope.a, $wrap_content($scope));
const $D_content__if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $if_content__setup);
const $D_content__input_show = /*@__PURE__*/ _closure_get_setup("b1", 4, ($scope) => $D_content__if($scope, $scope._.d ? 0 : 1));
const $input_show__closure = /*@__PURE__*/ _closure($D_content__input_show);
const $input_show = /*@__PURE__*/ _const(3, $input_show__closure);

// template.marko
const $show = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $input_show($scope.a, $scope.c)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$show($scope, !$scope.c);
}));
