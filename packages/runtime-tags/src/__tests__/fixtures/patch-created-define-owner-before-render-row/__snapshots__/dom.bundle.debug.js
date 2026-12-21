// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_rows = ($scope, input_rows) => $input_rows$1($scope["#childScope/0"], input_rows);
const $input = ($scope, input) => $input_rows($scope, input.rows);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/panel.marko
const $Box_content__walks = " D l%c";
const $Box_content__template = "<button class=inc> </button><!><!>";
const $template = "<button class=rename>rename</button><!><!>";
const $walks = " b%c";
const $for_content__q = /*@__PURE__*/ _register("__tests__/tags/panel.marko/setup/q#7", /*@__PURE__*/ _for_closure("#text/1", ($scope) => $Box_content__v($scope["#childScope/0"], $scope._.q), 6));
const $for_content__setup = ($scope) => {
	$for_content__q._($scope);
	$scope["#childScope/0"]._ = $scope._;
	$Box_content__setup($scope["#childScope/0"]);
};
const $if_content__q = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/q#3", "q/6", ($scope) => _text($scope["#text/0"], $scope._._.q), ($scope) => $scope._._);
const $if_content__setup = $if_content__q;
const $Box_content__v__OR__n = /*@__PURE__*/ _or(7, ($scope) => _text($scope["#text/1"], $scope.v + $scope.n));
const $Box_content__n = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/n#5", /*@__PURE__*/ _fill_let("n/6", $Box_content__v__OR__n));
const $Box_content__setup__script = _script("__tests__/tags/panel.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$Box_content__n($scope, +$scope.n + 1);
}));
const $Box_content__setup = ($scope) => {
	$Box_content__n($scope, 0);
	$Box_content__setup__script($scope);
};
const $Box_content__if = /*@__PURE__*/ _if("#text/2", "<i> </i>", "D ", $if_content__setup);
const $Box_content__v = /*@__PURE__*/ _const("v", ($scope) => {
	$Box_content__if($scope, $scope.v ? 0 : 1);
	$Box_content__v__OR__n($scope);
});
const $Box_content__$params = ($scope, $params2) => $Box_content__$temp($scope, $params2[0]);
const $Box_content__$temp = ($scope, $temp) => $Box_content__v($scope, $temp.v);
const $q__closure = /*@__PURE__*/ _closure($if_content__q);
const $q = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/q#4", /*@__PURE__*/ _fill_let("q/5", ($scope) => {
	$q__closure($scope);
	$for_content__q($scope);
}));
const $setup__script = _script("__tests__/tags/panel.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$q($scope, $scope.q + "!");
}));
function $setup($scope) {
	$q($scope, "label");
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/1", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($Box_content__template), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($Box_content__walks), $for_content__setup);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows]);
const $input = ($scope, input) => $input_rows($scope, input.rows);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template, $walks, $setup, $input);
