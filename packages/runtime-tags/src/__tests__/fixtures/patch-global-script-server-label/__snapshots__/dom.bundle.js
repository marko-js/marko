// tags/user-label.marko
const $template = "<p> </p>";
const $walks = " D l";
const $input_show__OR__name = /*@__PURE__*/ _or_setup("b2", 6, ($scope) => _text($scope.b, $scope.e ? $scope.f : "hidden"));
const $name = /*@__PURE__*/ _const(5, $input_show__OR__name);
const $setup__$global_user__script = _fill_global("b0", _script_patch("b0", ($scope) => $scope.a.title = $scope.$.user), "user");
const $setup__$global_user = /*@__PURE__*/ _fill_global("b1", ($scope) => {
	$name($scope, $scope.$.user);
	$setup__$global_user__script($scope);
}, "user");
const $setup = $setup__$global_user;
const $input_show = /*@__PURE__*/ _const(4, $input_show__OR__name);

// template.marko
const $if_content__open = /*@__PURE__*/ _if_closure(2, 0, ($scope) => $input_show($scope.a, $scope._.g));
const $if_content__setup = ($scope) => {
	$if_content__open._($scope);
	$setup($scope.a);
};
const $if = /*@__PURE__*/ _if(2, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => {
	$if($scope, $scope.g ? 0 : 1);
	$if_content__open($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));
