// tags/pick.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$2 = ($scope, input) => $input_content($scope, input.content);
var pick_default = /*@__PURE__*/ _template("__tests__/tags/pick.marko", $template$2, "b%c", 0, $input$2);

// tags/rows.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $for_content2__$params = ($scope, ch) => _text($scope["#text/0"], ch);
const $Box_content__v = /*@__PURE__*/ _fill("__tests__/tags/rows.marko/fill/v#7", /*@__PURE__*/ _fill_let("v/0", ($scope) => _return($scope, $scope.v)));
const $Box_content__setup = ($scope) => {
	_return_change($scope, $valueChange($scope));
	$Box_content__v($scope, $scope._["#LoopKey"]);
};
const $B_content = _content_resume("__tests__/tags/rows.marko/content#4", "<i>B</i>");
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $for_content__A__OR__B = /*@__PURE__*/ _or(8, ($scope) => {
	$input_content($scope["#childScope/2"], $scope["#LoopKey"] < "b" ? $scope._.A : $scope._.B);
	$for_content__dynamicTag($scope, $scope["#LoopKey"] < "b" ? $scope._.A : $scope._.B);
});
const $for_content__A = /*@__PURE__*/ _for_closure("#text/0", $for_content__A__OR__B, 6);
const $for_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<u> </u>", "D ", 0, $for_content2__$params);
const $for_content__if = /*@__PURE__*/ _if("#text/3", "<s>first</s>");
const $for_content__setup__script = _script("__tests__/tags/rows.marko/effect#3", ($scope) => _on($scope["#button/6"], "click", function() {
	_var_change($scope["#childScope/4"], "+", "box");
}));
const $for_content__setup = ($scope) => {
	$for_content__A._($scope);
	$for_content__B._($scope);
	$scope["#childScope/4"]._ = $scope;
	$Box_content__setup($scope["#childScope/4"]);
	_var($scope, "#childScope/4", $for_content__box);
	$for_content__for($scope, [$scope["#LoopKey"].split("")]);
	$for_content__if($scope, $scope["#LoopKey"] === "a" ? 0 : 1);
	$for_content__setup__script($scope);
};
const $for_content__B = /*@__PURE__*/ _for_closure("#text/0", $for_content__A__OR__B, 7);
const $for_content__box = _var_resume("__tests__/tags/rows.marko/var/box#2", ($scope, box) => _text($scope["#text/7"], box));
const $A_content = _content_resume("__tests__/tags/rows.marko/content#1", "<b>A</b>");
const $A = /*@__PURE__*/ _const("A");
const $B = /*@__PURE__*/ _const("B");
function $setup$1($scope) {
	$A($scope, { content: $A_content($scope) });
	$B($scope, { content: $B_content($scope) });
}
const $for = /*@__PURE__*/ _for_of("#text/0", /*@__PURE__*/ ((_w0) => `<!><!><!>${_w0}<!><button class=box> </button>`)($template$2), /*@__PURE__*/ ((_w0) => `b%b%b/${_w0}&%0&b D l`)("b%c"), $for_content__setup);
const $input_items$1 = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input$1 = ($scope, input) => $input_items$1($scope, input.items);
const $valueChange = ($scope) => function(x) {
	$Box_content__v($scope, $scope._["#LoopKey"] + x);
};
_resumed["__tests__/tags/rows.marko/fn/$valueChange#0"] = $valueChange;
var rows_default = /*@__PURE__*/ _template("__tests__/tags/rows.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button class=add>+</button>${_w0}${_w1}<!>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)("b%c", "b%c");
const $list = /*@__PURE__*/ _fill("__tests__/template.marko/fill/list#1", /*@__PURE__*/ _fill_let("list/6", ($scope) => $input_items$1($scope["#childScope/1"], $scope.list)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$list($scope, [...$scope.list, { id: "y" + $scope.list.length }]);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$setup$1($scope["#childScope/2"]);
	$list($scope, [{ id: "x" }]);
	$setup__script($scope);
}
const $input_items = ($scope, input_items) => $input_items$1($scope["#childScope/2"], input_items);
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
