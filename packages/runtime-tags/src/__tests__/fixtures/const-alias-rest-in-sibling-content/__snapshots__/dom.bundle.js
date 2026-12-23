// template.marko
const $Card_content__walks = " D l";
const $Card_content__template = "<b> </b>";
const $if_content2__setup = ($scope) => {
	$scope.a._ = $scope._;
	$Card_content__setup($scope.a);
};
const $Card_content__user_name = /*@__PURE__*/ _closure_get(9, ($scope) => _text($scope.b, $scope._.f), 0, "a4");
const $Card_content__setup = ($scope) => {
	$Card_content__user_name($scope);
	$Card_content__cardAttrs($scope);
};
const $Card_content__cardAttrs__script = _script("a3", ($scope) => _attrs_script($scope, "a"));
const $Card_content__cardAttrs = /*@__PURE__*/ _closure_get(11, ($scope) => {
	_attrs($scope, "a", $scope._.i);
	$Card_content__cardAttrs__script($scope);
}, 0, "a5");
const $else_content__user_name = /*@__PURE__*/ _if_closure(1, 1, ($scope) => _text($scope.b, $scope._.f));
const $else_content__setup = ($scope) => {
	$else_content__user_name._($scope);
	$else_content__attrs._($scope);
};
const $else_content__attrs__script = _script("a1", ($scope) => _attrs_script($scope, "a"));
const $else_content__attrs = /*@__PURE__*/ _if_closure(1, 1, ($scope) => {
	_attrs($scope, "a", $scope._.h);
	$else_content__attrs__script($scope);
});
const $if_content__user_name = /*@__PURE__*/ _if_closure(1, 0, ($scope) => _attr_input_value_default($scope, "a", $scope._.f));
const $for_content__if = /*@__PURE__*/ _if(1, "<input>", " ", $if_content__user_name, "<p> </p>", " D ", $else_content__setup);
const $for_content__if2 = /*@__PURE__*/ _if(2, $Card_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Card_content__walks), $if_content2__setup);
const $for_content__editing = /*@__PURE__*/ _let(6, ($scope) => {
	$for_content__if($scope, $scope.g ? 0 : 1);
	$for_content__if2($scope, $scope.g ? 0 : 1);
});
const $for_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$for_content__editing($scope, !$scope.g);
}));
