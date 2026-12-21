// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_error = ($scope, input_error) => $input_error$1($scope["#childScope/0"], input_error);
const $input = ($scope, input) => $input_error($scope, input.error);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/panel.marko
const $Tree_content__walks = " D l%c";
const $Tree_content__template = "<button class=inc> </button><!><!>";
const $template = "<button class=rename>rename</button><!><!>";
const $walks = " b%c";
const $if_content2__q = /*@__PURE__*/ _register("__tests__/tags/panel.marko/setup/q#9", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $Tree_content__v($scope["#childScope/0"], $scope._.q)));
const $if_content2__setup = ($scope) => {
	$if_content2__q._($scope);
	$scope["#childScope/0"]._ = $scope._;
	$Tree_content__setup($scope["#childScope/0"]);
	$Tree_content__tag_input_d($scope["#childScope/0"], 2);
};
const $if_content__q = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/q#3", "q/6", ($scope) => $Tree_content__v($scope["#childScope/0"], "r" + $scope._._.q), ($scope) => $scope._._);
const $if_content__setup = ($scope) => {
	$if_content__q($scope);
	$if_content__d._($scope);
	$scope["#childScope/0"]._ = $scope._._;
	$Tree_content__setup($scope["#childScope/0"]);
};
const $if_content__d = /*@__PURE__*/ _register("__tests__/tags/panel.marko/setup/d#7", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $Tree_content__tag_input_d($scope["#childScope/0"], $scope._.d - 1)));
const $Tree_content__v__OR__n = /*@__PURE__*/ _or(8, ($scope) => _text($scope["#text/1"], $scope.v + $scope.n));
const $Tree_content__n = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/n#5", /*@__PURE__*/ _fill_let("n/7", $Tree_content__v__OR__n));
const $Tree_content__setup__script = _script("__tests__/tags/panel.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$Tree_content__n($scope, +$scope.n + 1);
}));
const $Tree_content__setup = ($scope) => {
	$Tree_content__n($scope, 0);
	$Tree_content__setup__script($scope);
};
const $Tree_content__v = /*@__PURE__*/ _const("v", $Tree_content__v__OR__n);
const $Tree_content__if = /*@__PURE__*/ _if("#text/2", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($Tree_content__template), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($Tree_content__walks), $if_content__setup);
const $Tree_content__tag_input_d = /*@__PURE__*/ _const("d", ($scope) => {
	$Tree_content__if($scope, $scope.d ? 0 : 1);
	$if_content__d($scope);
});
const $Tree_content__$params = ($scope, $params2) => $Tree_content__$temp($scope, $params2[0]);
const $Tree_content__$temp = ($scope, $temp) => {
	$Tree_content__v($scope, $temp.v);
	$Tree_content__tag_input_d($scope, $temp.d);
};
const $q__closure = /*@__PURE__*/ _closure($if_content__q);
const $q = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/q#4", /*@__PURE__*/ _fill_let("q/5", ($scope) => {
	$q__closure($scope);
	$if_content2__q($scope);
}));
const $setup__script = _script("__tests__/tags/panel.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$q($scope, $scope.q + "!");
}));
function $setup($scope) {
	$q($scope, "label");
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($Tree_content__template), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($Tree_content__walks), $if_content2__setup);
const $input_error = ($scope, input_error) => $if($scope, input_error ? 0 : 1);
const $input = ($scope, input) => $input_error($scope, input.error);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template, $walks, $setup, $input);
