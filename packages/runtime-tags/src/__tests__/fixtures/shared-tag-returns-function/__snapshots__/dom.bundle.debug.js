// tags/journal.marko
const $template$1 = "";
const $walks$1 = "";
const $shared_content__items__script = _script("__tests__/tags/journal.marko_1_items#0", ($scope) => console.log($scope.items.join(",")));
const $shared_content__items = /*@__PURE__*/ _let("items/0", ($scope) => {
	_return($scope, $_return($scope));
	$shared_content__items__script($scope);
});
const $shared_content__setup = ($scope) => $shared_content__items($scope, []);
const $shared = /*@__PURE__*/ _shared("#shared/0", "__tests__/tags/journal.marko_0_#shared#0/shared", ($_) => $add$1, 0, 0, $shared_content__setup);
const $add$1 = _shared_var_resume("__tests__/tags/journal.marko_0_add#2/var", /*@__PURE__*/ _const("add", ($scope) => _return($scope, $scope.add)), "#shared/0");
const $setup$1 = $shared;
const $_return = ($scope) => function(item) {
	$shared_content__items($scope, [...$scope.items, item]);
};
_resumed["__tests__/tags/journal.marko_1/_return"] = $_return;
var journal_default = /*@__PURE__*/ _template("__tests__/tags/journal.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}<button class=a>a</button><button class=b>b</button>`)("", "");
const $walks = /*@__PURE__*/ ((_w0, _w1) => `0${_w0}&0${_w1}& b b`)("", "");
const $add = _var_resume("__tests__/template.marko_0_add#6/var", /*@__PURE__*/ _const("add"));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/4"], "click", function() {
		$scope.add("a");
	});
	_on($scope["#button/5"], "click", function() {
		$scope.addMore("b");
	});
});
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$setup$1($scope["#childScope/2"]);
	_var($scope, "#childScope/0", $add);
	_var($scope, "#childScope/2", $addMore);
	$setup__script($scope);
}
const $addMore = _var_resume("__tests__/template.marko_0_addMore#7/var", /*@__PURE__*/ _const("addMore"));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
