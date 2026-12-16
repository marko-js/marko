// tags/cell.marko
const $template$1 = "";
const $walks$1 = "";
const $shared_content__setup = ($scope) => _return($scope, {});
const $shared = /*@__PURE__*/ _shared("#shared/0", "__tests__/tags/cell.marko_0_#shared#0/shared", ($_) => $cell, 0, 0, $shared_content__setup);
const $cell = _shared_var_resume("__tests__/tags/cell.marko_0_cell#2/var", /*@__PURE__*/ _const("cell", ($scope) => _return($scope, $scope.cell)), "#shared/0");
const $setup$1 = $shared;
var cell_default = /*@__PURE__*/ _template("__tests__/tags/cell.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>show</button><!><!>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}& b%c`)("");
const $if_content__first__OR__second = /*@__PURE__*/ _or(4, ($scope) => _text($scope["#text/2"], $scope._.first === $scope.second ? "same" : "different"), 1, "#scopeOffset/1");
const $if_content__first = /*@__PURE__*/ _if_closure("#text/3", 0, $if_content__first__OR__second);
const $if_content__setup = ($scope) => {
	$if_content__first._($scope);
	$setup$1($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $if_content__second);
};
const $if_content__second = /*@__PURE__*/ _const("second", $if_content__first__OR__second);
const $if = /*@__PURE__*/ _if("#text/3", /*@__PURE__*/ ((_w0) => `${_w0}<output> </output>`)(""), /*@__PURE__*/ ((_w0) => `0${_w0}&D l`)(""), $if_content__setup);
const $show = /*@__PURE__*/ _let("show/4", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$show($scope, true);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $first);
	$show($scope, false);
	$setup__script($scope);
}
const $first = /*@__PURE__*/ _const("first");
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
