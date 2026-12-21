// template.marko
const $Inner_content__walks = " bD l";
const $Inner_content__template = "<script>window.fromInner = (window.fromInner || 0) + 1<\/script><p> </p>";
const $Outer_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Inner_content__walks);
const $Outer_content__template = $Inner_content__template;
const $template = "<button>toggle</button><!><span> </span>";
const $walks = " b%bD l";
const $if_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope._;
	$Outer_content__setup($scope["#childScope/0"]);
};
const $Inner_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#3", "input_label/7", ($scope) => _text($scope["#text/1"], $scope._._.input_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_label#5", 0);
const $Inner_content__setup = ($scope) => {
	$Inner_content__input_label($scope);
	_attr_nonce($scope, "#script/0");
};
const $Outer_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope;
	$Inner_content__setup($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/1", $Outer_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Outer_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#4", /*@__PURE__*/ _fill_let("open/6", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input_label__closure = /*@__PURE__*/ _closure($Inner_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/2"], $scope.input_label);
	$input_label__closure($scope);
});
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
