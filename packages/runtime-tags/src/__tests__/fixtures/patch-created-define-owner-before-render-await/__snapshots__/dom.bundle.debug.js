// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_promise = ($scope, input_promise) => $input_promise$1($scope["#childScope/0"], input_promise);
const $input = ($scope, input) => $input_promise($scope, input.promise);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/panel.marko
const $Box_content__walks = " D l%c";
const $Box_content__template = "<button class=inc> </button><!><!>";
const $Leaf_content__walks = " D l";
const $Leaf_content__template = "<button class=inc> </button>";
const $template = "<button class=rename>rename</button><!><!>";
const $walks = " b%c";
const $Leaf_content__v__OR__n = /*@__PURE__*/ _or(6, ($scope) => _text($scope["#text/1"], $scope.v + $scope.n));
const $Leaf_content__n = _let("n/5", $Leaf_content__v__OR__n);
const $Leaf_content__setup__script = _script("__tests__/tags/panel.marko/effect#6", ($scope) => _on($scope["#button/0"], "click", function() {
	$Leaf_content__n($scope, +$scope.n + 1);
}));
const $Leaf_content__setup = ($scope) => {
	$Leaf_content__n($scope, 0);
	$Leaf_content__setup__script($scope);
};
const $Leaf_content__v = /*@__PURE__*/ _const("v", $Leaf_content__v__OR__n);
const $Leaf_content__$params = ($scope, $params2) => $Leaf_content__$temp($scope, $params2[0]);
const $Leaf_content__$temp = ($scope, $temp) => $Leaf_content__v($scope, $temp.v);
const $await_content__q = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/q#4", "q/7", ($scope) => $Box_content__v($scope["#childScope/0"], $scope._._.q), ($scope) => $scope._._);
const $await_content__setup = ($scope) => {
	$await_content__q($scope);
	$scope["#childScope/0"]._ = $scope._._;
	$Box_content__setup($scope["#childScope/0"]);
};
const $if_content2__q = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/q#3", "q/7", ($scope) => $Leaf_content__v($scope["#childScope/0"], "r" + $scope._._.q), ($scope) => $scope._._);
const $if_content2__setup = ($scope) => {
	$if_content2__q($scope);
	$Leaf_content__setup($scope["#childScope/0"]);
};
const $Box_content__v__OR__n = /*@__PURE__*/ _or(7, ($scope) => _text($scope["#text/1"], $scope.v + $scope.n));
const $Box_content__n = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/n#10", /*@__PURE__*/ _fill_let("n/6", $Box_content__v__OR__n));
const $Box_content__setup__script = _script("__tests__/tags/panel.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$Box_content__n($scope, +$scope.n + 1);
}));
const $Box_content__setup = ($scope) => {
	$Box_content__n($scope, 0);
	$Box_content__setup__script($scope);
};
const $Box_content__if = /*@__PURE__*/ _if("#text/2", $Leaf_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Leaf_content__walks), $if_content2__setup);
const $Box_content__v = /*@__PURE__*/ _const("v", ($scope) => {
	$Box_content__if($scope, $scope.v ? 0 : 1);
	$Box_content__v__OR__n($scope);
});
const $Box_content__$params = ($scope, $params3) => $Box_content__$temp($scope, $params3[0]);
const $Box_content__$temp = ($scope, $temp2) => $Box_content__v($scope, $temp2.v);
const $await_content = /*@__PURE__*/ _await_content("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($Box_content__template), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($Box_content__walks), $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $if_content__input_promise = /*@__PURE__*/ _register("__tests__/tags/panel.marko/setup/input_promise#9", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_promise)));
const $if_content__setup = ($scope) => {
	$if_content__input_promise._($scope);
	$await_content($scope);
};
const $q__closure = /*@__PURE__*/ _closure($if_content2__q, $await_content__q);
const $q = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/q#7", /*@__PURE__*/ _fill_let("q/5", $q__closure));
const $setup__script = _script("__tests__/tags/panel.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$q($scope, $scope.q + "!");
}));
function $setup($scope) {
	$q($scope, "label");
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $input_promise = /*@__PURE__*/ _const("input_promise", ($scope) => {
	$if($scope, $scope.input_promise ? 0 : 1);
	$if_content__input_promise($scope);
});
const $input = ($scope, input) => $input_promise($scope, input.promise);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template, $walks, $setup, $input);
